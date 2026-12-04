<?php
defined( 'ABSPATH' ) || exit;

add_shortcode( 'headless_inquiry', function () { return '<!--headless-inquiry-form-->'; } );

add_action( 'init', function () {
	register_post_type( 'moko_inquiry', array(
		'labels' => array( 'name' => '询盘', 'singular_name' => '询盘', 'edit_item' => '查看询盘' ),
		'public' => false, 'publicly_queryable' => false, 'show_ui' => true, 'show_in_rest' => false,
		'show_in_graphql' => false, 'exclude_from_search' => true, 'rewrite' => false, 'query_var' => false,
		'can_export' => false, 'supports' => false, 'menu_icon' => 'dashicons-email-alt',
		'map_meta_cap' => false,
		'capabilities' => array_merge( array_fill_keys( array( 'read_post', 'edit_post', 'delete_post', 'edit_posts', 'edit_others_posts', 'publish_posts', 'read_private_posts', 'delete_posts', 'delete_private_posts', 'delete_published_posts', 'delete_others_posts', 'edit_private_posts', 'edit_published_posts' ), 'manage_options' ), array( 'create_posts' => 'do_not_allow' ) ),
	) );
} );

add_action( 'admin_init', function () {
	register_setting( 'general', 'moko_inquiry_recipient', array( 'type' => 'string', 'sanitize_callback' => function ( $value ) {
		$value = trim( (string) $value );
		if ( '' !== $value && ! is_email( $value ) ) {
			add_settings_error( 'moko_inquiry_recipient', 'invalid_email', '请输入有效的询盘收件邮箱。' );
			return get_option( 'moko_inquiry_recipient', '' );
		}
		return $value;
	} ) );
	add_settings_field( 'moko_inquiry_recipient', '询盘通知收件人', function () {
		printf( '<input type="email" class="regular-text" name="moko_inquiry_recipient" value="%s" placeholder="%s"><p class="description">留空使用站点管理邮箱。</p>', esc_attr( get_option( 'moko_inquiry_recipient', '' ) ), esc_attr( get_option( 'admin_email' ) ) );
	}, 'general' );
} );

add_filter( 'manage_moko_inquiry_posts_columns', function ( $columns ) {
	$columns['moko_mail'] = '邮件通知';
	return $columns;
} );
add_action( 'manage_moko_inquiry_posts_custom_column', function ( $column, $id ) {
	if ( 'moko_mail' === $column ) {
		echo 'accepted' === get_post_meta( $id, '_moko_notification', true ) ? '已提交' : '待处理';
	}
}, 10, 2 );

function mokopcb_inquiry_notify( $id ) {
	$email = get_post_meta( $id, '_moko_email', true );
	$to = get_option( 'moko_inquiry_recipient' ) ?: get_option( 'admin_email' );
	$accepted = is_email( $to ) && wp_mail( $to, sprintf( 'New website inquiry #%d', $id ),
		'View the inquiry in WordPress: ' . admin_url( 'post.php?action=edit&post=' . $id ), array( 'Reply-To: ' . $email ) );
	update_post_meta( $id, '_moko_notification', $accepted ? 'accepted' : 'failed' );
	if ( ! $accepted ) {
		error_log( 'Headless: wp_mail did not accept notification for inquiry #' . $id );
	}
}

add_action( 'add_meta_boxes_moko_inquiry', function () {
	add_meta_box( 'moko-inquiry-details', '询盘详情', function ( $post ) {
		foreach ( array( '姓名' => $post->post_title, '邮箱' => get_post_meta( $post->ID, '_moko_email', true ), '公司' => get_post_meta( $post->ID, '_moko_company', true ), '留言' => $post->post_content ) as $label => $value ) {
			printf( '<p><strong>%s</strong><br>%s</p>', esc_html( $label ), nl2br( esc_html( $value ) ) );
		}
		if ( 'accepted' === get_post_meta( $post->ID, '_moko_notification', true ) ) {
			echo '<p>通知已交给 WordPress 邮件系统。</p>';
		} else {
			$url = wp_nonce_url( admin_url( 'admin-post.php?action=moko_retry_inquiry&id=' . $post->ID ), 'moko_retry_' . $post->ID );
			echo '<p>邮件尚未成功提交。 <a href="' . esc_url( $url ) . '">重新发送通知</a></p>';
		}
	}, 'moko_inquiry' );
} );
add_action( 'admin_post_moko_retry_inquiry', function () {
	$id = absint( $_GET['id'] ?? 0 );
	if ( ! current_user_can( 'manage_options' ) || 'moko_inquiry' !== get_post_type( $id ) ) {
		wp_die( 'Forbidden', '', array( 'response' => 403 ) );
	}
	check_admin_referer( 'moko_retry_' . $id );
	if ( 'accepted' !== get_post_meta( $id, '_moko_notification', true ) ) {
		mokopcb_inquiry_notify( $id );
	}
	wp_safe_redirect( admin_url( 'post.php?action=edit&post=' . $id ) );
	exit;
} );

function mokopcb_authorize_inquiry( $request ) {
	if ( ! defined( 'HEADLESS_INQUIRY_SECRET' ) || strlen( HEADLESS_INQUIRY_SECRET ) < 32 ) {
		return new WP_Error( 'disabled', 'Inquiry service not configured.', array( 'status' => 503 ) );
	}
	$time = (string) $request->get_header( 'x-inquiry-time' );
	$body = $request->get_body();
	return strlen( $body ) <= 32768 && ctype_digit( $time ) && abs( time() - (int) $time ) <= 60 &&
		hash_equals( hash_hmac( 'sha256', $time . '.' . $body, HEADLESS_INQUIRY_SECRET ), (string) $request->get_header( 'x-inquiry-signature' ) );
}

function mokopcb_receive_inquiry( $request ) {
	$data = $request->get_json_params();
	foreach ( array( 'name' => 100, 'email' => 254, 'company' => 160, 'message' => 4000 ) as $key => $max ) {
		if ( ! isset( $data[ $key ] ) || ! is_string( $data[ $key ] ) || ! preg_match( '/^.{0,' . $max . '}$/usD', $data[ $key ] ) ) {
			return new WP_Error( 'invalid', 'Invalid inquiry fields.', array( 'status' => 422 ) );
		}
	}
	$name = sanitize_text_field( $data['name'] );
	$message = sanitize_textarea_field( $data['message'] );
	$email = $data['email'];
	if ( '' === $name || '' === $message || ! is_email( $email ) || preg_match( '/[\r\n]/', $email ) ) {
		return new WP_Error( 'invalid', 'Invalid inquiry fields.', array( 'status' => 422 ) );
	}
	$key = 'moko_inq_' . hash_hmac( 'sha256', strtolower( $email ), HEADLESS_INQUIRY_SECRET );
	if ( get_transient( $key ) ) {
		return new WP_Error( 'limited', 'Please wait before submitting again.', array( 'status' => 429 ) );
	}
	set_transient( $key, 1, 2 * MINUTE_IN_SECONDS );
	$id = wp_insert_post( wp_slash( array( 'post_type' => 'moko_inquiry', 'post_status' => 'private', 'post_title' => $name, 'post_content' => $message,
		'meta_input' => array( '_moko_email' => $email, '_moko_company' => sanitize_text_field( $data['company'] ) ) ) ), true );
	if ( is_wp_error( $id ) || ! $id ) {
		delete_transient( $key );
		return new WP_Error( 'not_saved', 'Could not save inquiry.', array( 'status' => 500 ) );
	}
	mokopcb_inquiry_notify( $id );
	return new WP_REST_Response( array( 'saved' => true ), 201, array( 'Cache-Control' => 'no-store' ) );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'mokopcb/v1', '/inquiries', array( 'methods' => 'POST', 'permission_callback' => 'mokopcb_authorize_inquiry', 'callback' => 'mokopcb_receive_inquiry' ) );
} );
