/**
 * @fileoverview checks imports from layer to layer according to fsd rules (you cant&#39;t import into lower layer from higher)
 * @author laygrd
 */
"use strict";

//------------------------------------------------------------------------------
// Requirements
//------------------------------------------------------------------------------

const rule = require("../../../lib/rules/layer-imports"),
  RuleTester = require("eslint").RuleTester;


//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester({
  parserOptions: { ecmaVersion: 6, sourceType: 'module' }
});
ruleTester.run("layer-imports", rule, {
  valid: [
    {
      filename: 'C:\\Users\\Desktop\\Projects\\blog_app\\src\\entities\\Rating.tsx',
      code: "import { Button } from 'shared/ui/Button/Button.tsx'",
      errors: [],
    },
    {
      filename: 'C:\\Users\\Desktop\\Projects\\blog_app\\src\\features\\rateArticle\\ui\\ArticleRating.tsx',
      code: "import { Article } from 'entities/Article'",
      errors: [],
    },
    {
      filename: 'C:\\Users\\Desktop\\Projects\\blog_app\\src\\entities\\Profile\\ui\\ProfileCard.tsx',
      code: "import { Popup } from '@/shared/ui/Popup'",
      options: [{ alias: '@' }],
      errors: []
    },
    {
      filename: 'C:\\Users\\Desktop\\Projects\\blog_app\\src\\entities\\Article\\ui\\Article.tsx',
      code: "import { StoreProvider } from 'app/providers/StoreProvider'",
      options: [{ ignoreImportPatterns: ['**/StoreProvider'] }],
      errors: []
    },
    {
      filename: 'C:\\Users\\Desktop\\Projects\\blog_app\\src\\shared\\ui\\Textarea\\Textarea.tsx',
      code: "import { useRef } from 'react'",
      errors: []
    },
    {
      filename: 'C:\\Users\\rosti\\Desktop\\projects\\blog-app\\config\\babel\\babelRemovePropsPlugin.ts',
      code: "import type { PluginItem } from '@babel/core';",
      // eslint-disable-next-line node/no-unpublished-require -- The parser is a test-only dependency.
      parser: require.resolve("@typescript-eslint/parser"),
      errors: []
    }
  ],

  invalid: [
    {
      filename: 'C:\\Users\\Desktop\\Projects\\blog_app\\src\\entities\\Rating.tsx',
      code: "import { RatingCard } from 'features/rateArticle'",
      errors: ['Importing from higher-level layers into lower-level layers is prohibited according to the FSD.'],
    },
    {
      filename: 'C:\\Users\\Desktop\\Projects\\blog_app\\src\\features\\rateArticle\\ui\\ArticleRating.tsx',
      code: "import { ErrorBoundaryProvider } from 'app/providers/ErrorBoundary'",
      errors: ['Importing from higher-level layers into lower-level layers is prohibited according to the FSD.'],
    },
    {
      filename: 'C:\\Users\\Desktop\\Projects\\blog_app\\src\\shared\\ui\\Popup.tsx',
      code: "import { UserCard } from '@/entities/User'",
      options: [{ alias: '@' }],
      errors: ['Importing from higher-level layers into lower-level layers is prohibited according to the FSD.']
    },
    {
      filename: 'C:\\Users\\Desktop\\Projects\\blog_app\\src\\entities\\Article\\ui\\Article.tsx',
      code: "import { SomeProvider } from 'app/providers/SomeProvider'",
      options: [{ ignoreImportPatterns: ['**/StoreProvider'] }],
      errors: ['Importing from higher-level layers into lower-level layers is prohibited according to the FSD.']
    },
  ],
});