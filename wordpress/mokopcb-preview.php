<?php
/**
 * Plugin Name: MOKOPCB Headless Preview
 * Description: Send authenticated page and post previews to a configured Next.js frontend.
 * Version: 1.4.0
 */
defined( 'ABSPATH' ) || exit;
require_once __DIR__ . '/inquiries.php';

// Keep existing installations working while new projects use the generic names.
if ( ! defined( 'HEADLESS_SITE_URL' ) && defined( 'MOKOPCB_FRONTEND_URL' ) ) {
	define( 'HEADLESS_SITE_URL', MOKOPCB_FRONTEND_URL );
}
if ( defined( 'HEADLESS_SITE_URL' ) && ! defined( 'HEADLESS_PREVIEW_URL' ) ) {
	define( 'HEADLESS_PREVIEW_URL', HEADLESS_SITE_URL );
}

add_action( 'plugins_loaded', function () {
	if ( ! headers_sent() ) {
		header( 'X-Robots-Tag: noindex, nofollow' );
	}
} );
add_filter( 'robots_txt', function () {
	// Do not block crawling: crawlers need to see the noindex header or redirect.
	return "User-agent: *\nAllow: /\n";
}, 99 );

add_action( 'after_setup_theme', function () {
	register_nav_menus( array( 'headless-primary' => 'Headless primary', 'headless-footer' => 'Headless footer' ) );
} );
add_action( 'graphql_register_types', function () {
	register_graphql_field( 'RootQuery', 'headlessLogoUrl', array(
		'type' => 'String',
		'resolve' => function () {
			return wp_get_attachment_image_url( get_theme_mod( 'custom_logo' ), 'full' ) ?: null;
		},
	) );
} );

// Preserve WordPress permalinks for GraphQL, Yoast and the authenticated preview handshake.
function mokopcb_frontend_url( $path ) {
	return rtrim( HEADLESS_SITE_URL, '/' ) . '/' . ltrim( $path, '/' );
}

function mokopcb_public_post_path( $post ) {
	if ( in_array( $post->post_status, array( 'draft', 'pending', 'future', 'private' ), true ) ) {
		require_once ABSPATH . 'wp-admin/includes/post.php';
		list( $template, $slug ) = get_sample_permalink( $post->ID );
		return wp_parse_url( str_replace( array( '%postname%', '%pagename%' ), $slug, $template ), PHP_URL_PATH );
	}
	return wp_parse_url( get_permalink( $post ), PHP_URL_PATH );
}

function mokopcb_row_actions( $actions, $post ) {
	if ( ! defined( 'HEADLESS_SITE_URL' ) || ! is_post_type_viewable( $post->post_type ) || ! current_user_can( 'edit_post', $post->ID ) || 'trash' === $post->post_status ) {
		return $actions;
	}
	if ( in_array( $post->post_status, array( 'draft', 'pending' ), true ) ) {
		$path = mokopcb_public_post_path( $post );
		if ( $path && '/' !== $path ) {
			// Core uses the "view" action key for Preview on drafts. Keep it intact.
			$actions['mokopcb_view'] = '<a href="' . esc_url( mokopcb_frontend_url( $path ) ) . '">' . esc_html__( 'View' ) . '</a>';
		}
	} elseif ( 'publish' === $post->post_status && ! isset( $actions['preview'] ) ) {
		$link = get_preview_post_link( $post );
		if ( $link ) {
			$actions['preview'] = '<a href="' . esc_url( $link ) . '">' . esc_html__( 'Preview' ) . '</a>';
		}
	}
	return $actions;
}
add_filter( 'post_row_actions', 'mokopcb_row_actions', 10, 2 );
add_filter( 'page_row_actions', 'mokopcb_row_actions', 10, 2 );

function mokopcb_preview_issue( $kind, $grant ) {
	$token = bin2hex( random_bytes( 32 ) );
	if ( ! set_transient( 'moko_' . $kind . hash( 'sha256', $token ), $grant, 'ticket' === $kind ? 60 : 900 ) ) {
		wp_die( 'Unable to store the preview grant.', '', array( 'response' => 503 ) );
	}
	return $token;
}

add_action( 'template_redirect', function () {
	if ( ! defined( 'HEADLESS_PREVIEW_URL' ) || ! is_preview() || ! is_singular() ) {
		return;
	}
	$id = get_queried_object_id();
	if ( ! current_user_can( 'edit_post', $id ) ) {
		wp_die( 'Preview access denied.', '', array( 'response' => 403 ) );
	}
	$grant = array( 'id' => $id, 'user' => get_current_user_id() );
	$token = mokopcb_preview_issue( 'ticket', $grant );
	nocache_headers();
	header( 'Referrer-Policy: origin' );
	header( 'X-Robots-Tag: noindex, nofollow' );
	// POST keeps the short-lived ticket out of URLs, referrers and access logs.
	printf( '<!doctype html><meta charset="utf-8"><title>Opening preview</title><form method="post" action="%s"><input type="hidden" name="ticket" value="%s"><button>Open preview</button></form><script>document.forms[0].submit()</script>',
		esc_url( rtrim( HEADLESS_PREVIEW_URL, '/' ) . '/preview/start' ), esc_attr( $token ) );
	exit;
}, 1 );

// Run after the private preview exchange, but before core canonical/theme redirects.
add_action( 'template_redirect', function () {
	if ( is_admin() || wp_doing_ajax() || wp_doing_cron() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ||
		( defined( 'GRAPHQL_REQUEST' ) && GRAPHQL_REQUEST ) || get_query_var( 'graphql' ) || is_robots() || is_favicon() ) {
		return;
	}
	if ( ! defined( 'HEADLESS_SITE_URL' ) || ! wp_parse_url( HEADLESS_SITE_URL, PHP_URL_HOST ) || untrailingslashit( HEADLESS_SITE_URL ) === untrailingslashit( home_url() ) ) {
		wp_die( 'Configure a separate HEADLESS_SITE_URL.', '', array( 'response' => 503 ) );
	}
	if ( ! in_array( $_SERVER['REQUEST_METHOD'], array( 'GET', 'HEAD' ), true ) || is_preview() ) {
		wp_die( 'Not available on the CMS.', '', array( 'response' => 404 ) );
	}
	$path = wp_parse_url( wp_unslash( $_SERVER['REQUEST_URI'] ), PHP_URL_PATH );
	if ( is_singular() ) {
		$path = mokopcb_public_post_path( get_queried_object() );
	} elseif ( is_category() || is_tag() || is_tax() ) {
		$link = get_term_link( get_queried_object() );
		if ( ! is_wp_error( $link ) ) {
			$path = wp_parse_url( $link, PHP_URL_PATH );
		}
	} elseif ( is_404() && '/' === $path ) {
		wp_die( 'Content not found.', '', array( 'response' => 404 ) );
	}
	nocache_headers();
	// Only forward the content path, never CMS query strings, nonces or cookies.
	$permanent = defined( 'HEADLESS_PERMANENT_REDIRECTS' ) && true === HEADLESS_PERMANENT_REDIRECTS && ! is_404() && ( ! is_singular() || 'publish' === get_post_status( get_queried_object_id() ) );
	wp_redirect( mokopcb_frontend_url( $path ?: '/' ), $permanent ? 301 : 302, 'MOKOPCB Headless' );
	exit;
}, 2 );

function mokopcb_queue_purge() {
	static $queued = false;
	if ( $queued || ! defined( 'HEADLESS_WEBHOOK_SECRET' ) || ! defined( 'HEADLESS_SITE_URL' ) ) {
		return;
	}
	$queued = true;
	add_action( 'shutdown', function () {
		$time = (string) time();
		$response = wp_remote_post( mokopcb_frontend_url( '/api/revalidate' ), array(
			'timeout' => 4, 'redirection' => 0,
			'headers' => array( 'X-Headless-Time' => $time, 'X-Headless-Signature' => hash_hmac( 'sha256', 'purge:' . $time, HEADLESS_WEBHOOK_SECRET ) ),
		) );
		if ( is_wp_error( $response ) || 204 !== wp_remote_retrieve_response_code( $response ) ) {
			error_log( 'Headless: public cache invalidation failed; check the frontend URL, secret and clock.' );
		}
	} );
}
add_action( 'save_post', function ( $id ) {
	if ( 'moko_inquiry' !== get_post_type( $id ) && ! wp_is_post_revision( $id ) && ! wp_is_post_autosave( $id ) ) {
		mokopcb_queue_purge();
	}
} );
foreach ( array( 'deleted_post', 'created_term', 'edited_term', 'delete_term', 'set_object_terms', 'wp_update_nav_menu', 'profile_update' ) as $hook ) {
	add_action( $hook, 'mokopcb_queue_purge' );
}

add_action( 'rest_api_init', function () {
	foreach ( array( 'exchange' => 'ticket', 'read' => 'session' ) as $route => $kind ) {
		register_rest_route( 'mokopcb/v1', '/' . $route, array(
			'methods' => 'POST',
			'permission_callback' => function ( $request ) use ( $kind ) {
				$token = $request->get_json_params()['token'] ?? '';
				if ( ! is_string( $token ) || ! preg_match( '/^[a-f0-9]{64}$/D', $token ) ) {
					return false;
				}
				$key = 'moko_' . $kind . hash( 'sha256', $token );
				$grant = get_transient( $key );
				if ( ! $grant || ! user_can( $grant['user'], 'edit_post', $grant['id'] ) ) {
					return false;
				}
				$request->set_param( '_moko_key', $key );
				$request->set_param( '_moko_grant', $grant );
				return true;
			},
			'callback' => function ( $request ) use ( $kind ) {
				$grant = $request->get_param( '_moko_grant' );
				if ( 'ticket' === $kind ) {
					if ( ! delete_transient( $request->get_param( '_moko_key' ) ) ) {
						return new WP_Error( 'expired', 'Ticket expired.', array( 'status' => 403 ) );
					}
					$data = array( 'id' => $grant['id'], 'session' => mokopcb_preview_issue( 'session', $grant ) );
				} else {
					$post = get_post( $grant['id'] );
					if ( ! $post || 'trash' === $post->post_status ) {
						return new WP_Error( 'missing', 'Preview unavailable.', array( 'status' => 404 ) );
					}
					$autosave = wp_get_post_autosave( $post->ID, $grant['user'] );
					$source = $autosave && $autosave->post_modified_gmt >= $post->post_modified_gmt ? $autosave : $post;
					$data = array( 'id' => $post->ID, 'title' => $source->post_title, 'content' => apply_filters( 'the_content', $source->post_content ) );
				}
				$response = rest_ensure_response( $data );
				$response->header( 'Cache-Control', 'private, no-store' );
				return $response;
			},
		) );
	}
} );
