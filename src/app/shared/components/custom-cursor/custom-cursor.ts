import { Component, OnInit, OnDestroy, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-custom-cursor',
  standalone: true,
  templateUrl: './custom-cursor.html',
  styleUrl: './custom-cursor.scss',
})
export class CustomCursorComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  cursorX = signal(0);
  cursorY = signal(0);
  isPointer = signal(false);
  isVisible = signal(false);

  private mouseMoveHandler = (e: MouseEvent) => {
    this.cursorX.set(e.clientX);
    this.cursorY.set(e.clientY);
    this.isVisible.set(true);
  };

  private mouseOverHandler = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const isClickable =
      target.tagName === 'A' ||
      target.tagName === 'BUTTON' ||
      target.closest('a') !== null ||
      target.closest('button') !== null ||
      window.getComputedStyle(target).cursor === 'pointer';
    this.isPointer.set(isClickable);
  };

  private mouseLeaveHandler = () => {
    this.isVisible.set(false);
  };

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      document.addEventListener('mousemove', this.mouseMoveHandler);
      document.addEventListener('mouseover', this.mouseOverHandler);
      document.addEventListener('mouseleave', this.mouseLeaveHandler);
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      document.removeEventListener('mousemove', this.mouseMoveHandler);
      document.removeEventListener('mouseover', this.mouseOverHandler);
      document.removeEventListener('mouseleave', this.mouseLeaveHandler);
    }
  }
}
