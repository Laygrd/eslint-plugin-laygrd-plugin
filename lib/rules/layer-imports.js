/**
 * @fileoverview checks imports from layer to layer according to fsd rules (you cant't import into lower layer from higher)
 * @author laygrd
 */
"use strict";

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------

const micromatch = require('micromatch');
const { isPathRelative, normalizePathSeparators } = require('../helpers');

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    // eslint-disable-next-line eslint-plugin/require-meta-type
    type: null, // `problem`, `suggestion`, or `layout`
    docs: {
      description: "checks imports from layer to layer according to fsd rules (you cant't import into lower layer from higher)",
      recommended: false,
      url: null,
    },
    fixable: null, // Or `code` or `whitespace`
    schema: [
      {
        type: 'object',
        properties: {
          alias: { 
            type: 'string'
          },
          ignoreImportPatterns: { 
            type: 'array'
          }
        }
      }
    ],
    messages: {},
  },

  create(context) {
    const layers = {
      'app': ['shared', 'entities', 'features', 'widgets', 'pages'],
      'pages': ['shared', 'entities', 'features', 'widgets'],
      'widgets': ['shared', 'entities', 'features'],
      'features': ['shared', 'entities'],
      'entities': ['shared', 'entities'],
      'shared': ['shared']
    }

    const availableLayers = {
      'app': 'app',
      'pages': 'pages',
      'widgets': 'widgets',
      'features': 'features',
      'entities': 'entities',
      'shared': 'shared'
    }

    const { alias = '', ignoreImportPatterns = [] } = context.options[0] || {};

    const getCurrentFileLayer = () => {
      const currentFilePath = context.getFilename();

      const normalizedPath = normalizePathSeparators(currentFilePath);
      const projectPath = normalizedPath?.split('src')[1];
      const segments = projectPath.split('/');

      return segments[1];
    }

    const getImportLayer = (value) => {
      const importPath = alias ? value.replace(`${alias}/`, '') : value;

      const segments = importPath?.split('/');

      return segments?.[0];
    }


    return {
        ImportDeclaration(node) {
          const importPath = node.source.value;

          const currentFileLayer = getCurrentFileLayer();
          const importLayer = getImportLayer(importPath);

          if (isPathRelative(importPath)) {
            return;
          }

          if ( !availableLayers[importLayer] || !availableLayers[currentFileLayer] ) {
            return;
          }

          const isIgnored = ignoreImportPatterns.some((pattern) => {
            return micromatch.isMatch(importPath, pattern);
          });

          if (isIgnored) {
            return;
          }

          if (!layers[currentFileLayer]?.includes(importLayer)) {
            context.report({node: node, message: 'Importing from higher-level layers into lower-level layers is prohibited according to the FSD.'});
          }

        }
    };
  },
};