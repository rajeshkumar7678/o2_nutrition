import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: () => true, // Allow public read access
    create: () => true, // Allow public create access for seeding
    update: () => true, // Allow public update access
    delete: () => true, // Allow public delete access
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'images',
      type: 'array',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'rating',
      type: 'number',
      min: 0,
      max: 5,
      admin: {
        step: 0.1,
      },
    },
    {
      name: 'reviews',
      type: 'number',
      min: 0,
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      min: 0,
    },
    {
      name: 'originalPrice',
      type: 'number',
      min: 0,
    },
    {
      name: 'onSale',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'category',
      type: 'text',
      required: true,
    },
    {
      name: 'categorySlug',
      type: 'text',
      required: true,
    },
    {
      name: 'subcategory',
      type: 'text',
    },
    {
      name: 'subcategorySlug',
      type: 'text',
    },
    {
      name: 'brand',
      type: 'text',
      required: true,
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'trending',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'certifications',
      type: 'array',
      fields: [
        {
          name: 'certification',
          type: 'text',
        },
      ],
    },
    {
      name: 'nutritionInfo',
      type: 'group',
      fields: [
        {
          name: 'servingSize',
          type: 'text',
        },
        {
          name: 'servingsPerContainer',
          type: 'number',
          min: 0,
        },
        {
          name: 'protein',
          type: 'text',
        },
        {
          name: 'carbohydrates',
          type: 'text',
        },
        {
          name: 'fat',
          type: 'text',
        },
        {
          name: 'calories',
          type: 'number',
          min: 0,
        },
        {
          name: 'sodium',
          type: 'text',
        },
        {
          name: 'calcium',
          type: 'text',
        },
      ],
    },
    {
      name: 'ingredients',
      type: 'array',
      fields: [
        {
          name: 'ingredient',
          type: 'text',
        },
      ],
    },
    {
      name: 'subscriptionOptions',
      type: 'group',
      fields: [
        {
          name: 'available',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          name: 'discounts',
          type: 'group',
          fields: [
            {
              name: 'monthly',
              type: 'number',
              min: 0,
              max: 100,
            },
            {
              name: 'quarterly',
              type: 'number',
              min: 0,
              max: 100,
            },
            {
              name: 'biannual',
              type: 'number',
              min: 0,
              max: 100,
            },
          ],
        },
      ],
    },
    {
      name: 'bundledOffers',
      type: 'array',
      fields: [
        {
          name: 'id',
          type: 'text',
          required: true,
        },
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'productIds',
          type: 'array',
          fields: [
            {
              name: 'productId',
              type: 'number',
            },
          ],
        },
        {
          name: 'originalPrice',
          type: 'number',
          min: 0,
        },
        {
          name: 'bundlePrice',
          type: 'number',
          min: 0,
        },
        {
          name: 'savings',
          type: 'number',
          min: 0,
          max: 100,
        },
      ],
    },
  ],
}
