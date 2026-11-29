import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import ServerSideRender from '@wordpress/server-side-render';
import { PanelBody, TextControl } from '@wordpress/components';

registerBlockType('portfolio/contact-form', {
  edit: ({ attributes = { formId: 0 }, setAttributes }: IWPFormsContactAttributesState) => {
    return (
      <>
        <InspectorControls>
          <PanelBody title="WP Forms">
            <TextControl
              label="Form ID"
              type="number"
              min={0}
              help="Enter the ID of a form created in WPForms."
              value={attributes.formId || ''}
              onChange={(value: string) => {
                const formId = Number.parseInt(value, 10);
                setAttributes({ formId: Number.isNaN(formId) ? 0 : formId });
              }}
            />
          </PanelBody>
        </InspectorControls>
        <div {...useBlockProps()}>
          <ServerSideRender
            block="portfolio/contact-form"
            attributes={attributes}
          />
        </div>
      </>
    );
  },

  save: () => null,
});
