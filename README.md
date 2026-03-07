# ngx-markdown-pages

An Angular library for rendering markdown files as routable pages. Built on top of [ngx-markdown](https://github.com/jfcere/ngx-markdown).

## Install

```bash
npm install ngx-markdown-pages ngx-markdown marked
```

## Setup

Call `provideMarkdownPages()` in your application providers:

```typescript
import { provideMarkdownPages } from 'ngx-markdown-pages';

bootstrapApplication(AppComponent, {
  providers: [
    provideMarkdownPages(),
  ],
});
```

To enable the clipboard copy button on code blocks:

```typescript
provideMarkdownPages({ clipboard: true })
```

## Routing

Define your markdown pages with `markdownPageRoutes()`:

```typescript
import { markdownPageRoutes } from 'ngx-markdown-pages';

const routes: Routes = [
  ...markdownPageRoutes([
    { path: 'getting-started', markdownFile: 'assets/docs/getting-started.md' },
    { path: 'api-reference', markdownFile: 'assets/docs/api-reference.md' },
  ]),
];
```

Each route renders a `MarkdownPageComponent` that loads and displays the specified markdown file. Heading anchor links with smooth scrolling are handled automatically.
