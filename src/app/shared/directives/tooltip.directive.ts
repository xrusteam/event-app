import {
  Overlay,
  OverlayPositionBuilder,
  OverlayRef,
} from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  input,
  InputSignal,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';

@Directive({
  standalone: true,
  selector: '[tooltip]',
})
export class TooltipDirective implements OnDestroy {
  private readonly viewContainerRef: ViewContainerRef =
    inject(ViewContainerRef);
  private readonly elementRef: ElementRef = inject(ElementRef);

  private readonly overlay: Overlay = inject(Overlay);
  private readonly overlayPositionBuilder: OverlayPositionBuilder = inject(
    OverlayPositionBuilder
  );

  public readonly content: InputSignal<TemplateRef<unknown>> = input.required<
    TemplateRef<unknown>
  >({ alias: 'tooltip' });
  public readonly context = input<unknown>();

  private overlayRef?: OverlayRef;

  constructor() {
    this.defineOverlay();
  }

  public ngOnDestroy(): void {
    this.overlayRef?.dispose();
  }

  @HostListener('mouseenter')
  public showContent(): void {
    const template = new TemplatePortal(
      this.content(),
      this.viewContainerRef,
      this.context()
    );
    this.overlayRef?.attach(template);
  }

  @HostListener('mouseout')
  public hideContent(): void {
    this.overlayRef?.detach();
  }

  private defineOverlay(): void {
    const positions = this.overlayPositionBuilder
      .flexibleConnectedTo(this.elementRef)
      .withPositions([
        {
          originX: 'center',
          originY: 'top',
          overlayX: 'center',
          overlayY: 'bottom',
        },
      ]);

    this.overlayRef = this.overlay.create({ positionStrategy: positions });
  }
}
