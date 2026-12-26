# Accessibility

The library uses native inputs, buttons, ranges, select elements, fieldsets, dialogs and form-associated custom elements instead of treating visual animation as the only interface.

## Interaction contract

- Keyboard operation must select the same values as pointer operation. Native range, radio and checkbox keyboard behavior applies. Custom menu, tabs and related controls explicitly implement their documented keyboard paths.
- Focus indicators remain visible, including for visually hidden native inputs inside illustrated labels. Modal controls use native dialog focus containment. Closing a drawer or dismissing an inline notice restores a relevant focus target.
- Text alternatives and visible labels accompany color-dependent signals. Pure decorative SVGs are hidden from assistive technology. Controls that reveal or hide local content update visibility or inert state appropriately.
- Input state and meaningful form values are independent of animation timing. Animations do not determine success or commit values.
- Reduced-motion preference disables or shortens decorative transitions and explicitly started motion where applicable. Real timers still calculate elapsed time; their data does not depend on animation.
- Responsive controls are checked at 930, 390 and 320 CSS pixels in Chromium.

## Limits

Automated accessibility and responsive behavior checks are not a comprehensive WCAG conformance evaluation. A consuming site must choose appropriate labels, focus order, surrounding contrast and form error presentation. Native date/time pickers, clipboard access and local storage depend on browser and platform capabilities. Manual testing with assistive technology and additionally supported browsers is recommended.
