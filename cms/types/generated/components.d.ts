import type { Schema, Struct } from '@strapi/strapi';

export interface NetworkRegion extends Struct.ComponentSchema {
  collectionName: 'components_network_region';
  info: {
    displayName: 'Region';
  };
  attributes: {
    countries: Schema.Attribute.Text;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_cta';
  info: {
    displayName: 'Call to action';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    button: Schema.Attribute.Component<'shared.link-button', false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFeature extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature';
  info: {
    displayName: 'Feature';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Enumeration<
      [
        'globe',
        'ship',
        'box',
        'building',
        'shield',
        'clock',
        'tag',
        'users',
        'handshake',
        'target',
        'eye',
        'heart',
        'leaf',
        'cube',
        'crane',
        'factory',
        'cart',
        'flask',
        'certificate',
        'scale',
        'lock',
        'award',
        'bolt',
        'headset',
        'truck',
        'plane',
        'warehouse',
      ]
    >;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedLinkButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_link_button';
  info: {
    displayName: 'Link button';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
    variant: Schema.Attribute.Enumeration<['primary', 'outline', 'dark']> &
      Schema.Attribute.DefaultTo<'primary'>;
  };
}

export interface SharedPageHero extends Struct.ComponentSchema {
  collectionName: 'components_shared_page_hero';
  info: {
    displayName: 'Page hero';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seo';
  info: {
    displayName: 'SEO';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 170;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_link';
  info: {
    displayName: 'Social link';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['facebook', 'instagram', 'linkedin', 'x', 'youtube', 'whatsapp']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStat extends Struct.ComponentSchema {
  collectionName: 'components_shared_stat';
  info: {
    displayName: 'Stat';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      [
        'globe',
        'ship',
        'box',
        'building',
        'shield',
        'clock',
        'tag',
        'users',
        'handshake',
        'target',
        'eye',
        'heart',
        'leaf',
        'cube',
        'crane',
        'factory',
        'cart',
        'flask',
        'certificate',
        'scale',
        'lock',
        'award',
        'bolt',
        'headset',
        'truck',
        'plane',
        'warehouse',
      ]
    >;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'network.region': NetworkRegion;
      'shared.cta': SharedCta;
      'shared.feature': SharedFeature;
      'shared.link-button': SharedLinkButton;
      'shared.page-hero': SharedPageHero;
      'shared.seo': SharedSeo;
      'shared.social-link': SharedSocialLink;
      'shared.stat': SharedStat;
    }
  }
}
