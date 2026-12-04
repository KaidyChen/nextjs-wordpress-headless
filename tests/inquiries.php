<?php
// Standalone contract test: no live CMS, personal data or SMTP connection required.
define( 'ABSPATH', __DIR__ );
define( 'HEADLESS_INQUIRY_SECRET', bin2hex( random_bytes( 32 ) ) );
define( 'MINUTE_IN_SECONDS', 60 );
function add_action( ...$args ) {}
function add_filter( ...$args ) {}
function add_shortcode( ...$args ) {}
class WP_Error { public function __construct( public $code, public $message, public $data ) {} }
class WP_REST_Response { public function __construct( public $data, public $status, public $headers ) {} }
function is_wp_error( $v ) { return $v instanceof WP_Error; }
function wp_slash( $v ) { return $v; }
function is_email( $v ) { return filter_var( $v, FILTER_VALIDATE_EMAIL ); }
function sanitize_text_field( $v ) { return trim( strip_tags( $v ) ); }
function sanitize_textarea_field( $v ) { return sanitize_text_field( $v ); }
function get_transient( $key ) { return $GLOBALS['limits'][ $key ] ?? false; }
function set_transient( $key, $v, $ttl ) { $GLOBALS['limits'][ $key ] = $v; }
function delete_transient( $key ) { unset( $GLOBALS['limits'][ $key ] ); }
function wp_insert_post( $v ) { $GLOBALS['record'] = $v; return $GLOBALS['save_ok'] ? 1 : 0; }
function get_post_meta( $id, $key ) { return $GLOBALS['record']['meta_input'][ $key ]; }
function update_post_meta( $id, $key, $v ) { $GLOBALS['record']['meta_input'][ $key ] = $v; }
function get_option( $key ) { return 'admin_email' === $key ? 'admin@example.test' : ''; }
function admin_url( $path ) { return 'https://cms.example.test/wp-admin/' . $path; }
function wp_mail( $to, $subject, $body, $headers ) {
	check( 'private' === $GLOBALS['record']['post_status'] && 'moko_inquiry' === $GLOBALS['record']['post_type'] );
	check( 'admin@example.test' === $to && array( 'Reply-To: test@example.test' ) === $headers );
	$GLOBALS['mail_count']++;
	return $GLOBALS['mail_ok'];
}
function check( $condition ) { if ( ! $condition ) { throw new Exception( 'Inquiry assertion failed' ); } }
require __DIR__ . '/../wordpress/inquiries.php';
$req = new class {
	public $data = array( 'name' => 'Test', 'email' => 'test@example.test', 'company' => '', 'message' => 'Test message' );
	public $headers = array();
	function get_header( $key ) { return $this->headers[ $key ] ?? ''; }
	function get_body() { return json_encode( $this->data ); }
	function get_json_params() { return $this->data; }
};
check( ! mokopcb_authorize_inquiry( $req ) );
$time = (string) time();
$req->headers = array( 'x-inquiry-time' => $time, 'x-inquiry-signature' => hash_hmac( 'sha256', $time . '.' . $req->get_body(), HEADLESS_INQUIRY_SECRET ) );
check( mokopcb_authorize_inquiry( $req ) );
$req->data['message'] .= '!';
check( ! mokopcb_authorize_inquiry( $req ) );
$mail_count = 0; $save_ok = false; $mail_ok = false;
check( 500 === mokopcb_receive_inquiry( $req )->data['status'] && 0 === $mail_count );
$save_ok = true;
check( 201 === mokopcb_receive_inquiry( $req )->status && 'failed' === get_post_meta( 1, '_moko_notification' ) );
check( 429 === mokopcb_receive_inquiry( $req )->data['status'] && 1 === $mail_count );
$mail_ok = true;
mokopcb_inquiry_notify( 1 );
check( 'accepted' === get_post_meta( 1, '_moko_notification' ) && 2 === $mail_count );
echo "Inquiry persistence, signature, rate limit and mail retry OK\n";
