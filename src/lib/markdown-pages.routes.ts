import { Route } from '@angular/router';
import { MarkdownPageComponent } from './markdown-page.component';
import { MarkdownPageConfig } from './markdown-pages.config';

export function markdownPageRoutes(config: MarkdownPageConfig[]): Route[] {
  return config.map(({ path, markdownFile }) => ({
    path,
    component: MarkdownPageComponent,
    data: { markdownFile },
  }));
}
