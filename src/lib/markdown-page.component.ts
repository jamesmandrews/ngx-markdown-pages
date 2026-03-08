import { Component, ElementRef, inject } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MarkdownComponent } from 'ngx-markdown';
import { MARKDOWN_PAGES_OPTIONS } from './markdown-pages.config';

@Component({
  selector: 'mdp-markdown-page',
  standalone: true,
  imports: [MarkdownComponent, NgComponentOutlet],
  template: `
    @if (options.headerComponent) {
      <ng-container *ngComponentOutlet="options.headerComponent" />
    }
    <markdown [src]="markdownSrc()" [disableSanitizer]="true" [clipboard]="options.clipboard ?? false" />
    @if (options.footerComponent) {
      <ng-container *ngComponentOutlet="options.footerComponent" />
    }
  `,
  host: { '(click)': 'onClick($event)' },
})
export class MarkdownPageComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private el = inject(ElementRef<HTMLElement>);
  protected options = inject(MARKDOWN_PAGES_OPTIONS);

  markdownSrc = toSignal(
    this.route.data.pipe(map((data) => data['markdownFile'] as string)),
    { initialValue: '' }
  );

  onClick(event: MouseEvent) {
    const anchor = (event.target as HTMLElement).closest('a');
    const href = anchor?.getAttribute('href');
    if (!href?.startsWith('#')) return;

    event.preventDefault();
    const fragment = href.substring(1);
    this.router.navigate([], { relativeTo: this.route, fragment }).then(() => {
      document.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth' });
    });
  }
}
