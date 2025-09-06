import { Directive, ElementRef, HostListener, OnInit, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
  selector: '[vortexCursor]'
})
export class VortexCursorDirective implements OnInit, OnDestroy {
  private vortexDots: HTMLElement[] = [];
  private positions: { x: number, y: number }[] = [];
  private dotCount = 18;
  private trailing = 0.45;
  private animationFrame: any;

  constructor(private renderer: Renderer2) {}

  ngOnInit() {
    for (let i = 0; i < this.dotCount; i++) {
      const dot = this.renderer.createElement('div');
      this.renderer.addClass(dot, 'vortex-dot');
      this.renderer.setStyle(dot, 'position', 'fixed');
      this.renderer.setStyle(dot, 'width', `${12 - i * 0.5}px`);
      this.renderer.setStyle(dot, 'height', `${12 - i * 0.5}px`);
      this.renderer.setStyle(dot, 'border-radius', '50%');
      this.renderer.setStyle(dot, 'background', `radial-gradient(circle, rgba(139,92,246,${1 - i / this.dotCount}) 0%, transparent 80%)`);
      this.renderer.setStyle(dot, 'pointer-events', 'none');
      this.renderer.setStyle(dot, 'z-index', '9999');
      this.renderer.setStyle(dot, 'transition', 'background 0.3s');
      this.renderer.appendChild(document.body, dot);
      this.vortexDots.push(dot);
      this.positions.push({ x: window.innerWidth/2, y: window.innerHeight/2 });
    }
    this.loop();
  }

  ngOnDestroy() {
    this.vortexDots.forEach(dot => this.renderer.removeChild(document.body, dot));
    cancelAnimationFrame(this.animationFrame);
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.positions[0] = { x: event.clientX, y: event.clientY };
  }

  private loop = () => {
    for (let i = 1; i < this.dotCount; i++) {
      this.positions[i].x += (this.positions[i - 1].x - this.positions[i].x) * this.trailing;
      this.positions[i].y += (this.positions[i - 1].y - this.positions[i].y) * this.trailing;
      this.renderer.setStyle(this.vortexDots[i], 'left', `${this.positions[i].x}px`);
      this.renderer.setStyle(this.vortexDots[i], 'top', `${this.positions[i].y}px`);
    }
    // First dot follows mouse exactly
    this.renderer.setStyle(this.vortexDots[0], 'left', `${this.positions[0].x}px`);
    this.renderer.setStyle(this.vortexDots[0], 'top', `${this.positions[0].y}px`);
    this.animationFrame = requestAnimationFrame(this.loop);
  }
}
