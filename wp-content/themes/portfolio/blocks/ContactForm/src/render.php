<?php
$form_id = absint( $attributes['formId'] ?? 0 );
?>

<section class="mx-auto max-w-7xl px-6 py-20 lg:px-8">
    <?php if ( $form_id < 1 ) : ?>
        <?php if ( is_admin() ) : ?>
            <p>Enter a WP Forms form ID in the block settings.</p>
        <?php endif; ?>
    <?php elseif ( ! class_exists( 'WPForms' ) ) : ?>
        <p>The WP Forms plugin must be activated to display this form.</p>
    <?php elseif ( ! shortcode_exists( 'wpforms' ) ) : ?>
        <p>WP Forms is active, but the form shortcode is unavailable.</p>
    <?php else : ?>
        <?php echo do_shortcode( '[wpforms id="' . $form_id . '"]' ); ?>
    <?php endif; ?>
</section>
