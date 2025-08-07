// schemas/careerPosition.js

import {defineField, defineType} from 'sanity'

export default defineType({
  // This is the a unique name for this document type
  name: 'careerPosition',

  // This is the human-readable name of the document type
  title: 'Career Position',

  // The type of schema this is (in this case, a document)
  type: 'document',

  // These are the fields that will make up our document
  fields: [
    defineField({
      name: 'job_id',
      title: 'Job ID',
      type: 'string',
      description: 'A unique identifier for this job position.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'jobTitle',
      title: 'Job Title',
      type: 'string',
      description: 'The title of the position (e.g., Senior Software Engineer).',
      validation: (Rule) => Rule.required(), // Makes this field required
    }),
    defineField({
      name: 'company',
      title: 'Company',
      type: 'string',
      description: 'The name of the company.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'The unique URL path for this position. Click "Generate" to create from the job title.',
      options: {
        source: 'jobTitle', // Automatically generate from the 'jobTitle' field
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'The location of the job (e.g., "Remote" or "Durrës, Albania").',
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment Type',
      type: 'string',
      options: {
        list: [
          {title: 'Full-time', value: 'full-time'},
          {title: 'Part-time', value: 'part-time'},
          {title: 'Contract', value: 'contract'},
          {title: 'Internship', value: 'internship'},
        ],
        layout: 'radio', // Use radio buttons for a better UI
      },
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      options: {
        dateFormat: 'MMMM, YYYY', // e.g., August, 2025
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'isCurrent',
      title: 'Is this your current position?',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'endDate',
      title: 'End Date',
      type: 'date',
      options: {
        dateFormat: 'MMMM, YYYY',
      },
      // This field will be hidden if 'isCurrent' is checked
      hidden: ({document}) => document?.isCurrent === true,
    }),
    defineField({
      name: 'description',
      title: 'Description & Responsibilities',
      type: 'array', // This signifies a block content editor
      of: [
        {
          type: 'block', // The standard rich text block
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [
            {title: 'Bullet', value: 'bullet'},
            {title: 'Numbered', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Strong', value: 'strong'},
              {title: 'Emphasis', value: 'em'},
            ],
          },
        },
      ],
      description: 'A detailed description of your roles, responsibilities, and achievements.',
    }),
  ],

  // Customize the preview in the Sanity Studio list view
  preview: {
    select: {
      title: 'jobTitle',
      subtitle: 'company',
      isCurrent: 'isCurrent',
      startDate: 'startDate',
      endDate: 'endDate',
    },
    prepare({title, subtitle, isCurrent, startDate, endDate}) {
      const start = new Date(startDate).getFullYear();
      const end = isCurrent ? 'Present' : new Date(endDate).getFullYear();
      return {
        title: title,
        subtitle: `${subtitle} | ${start} - ${end}`,
      };
    },
  },
});