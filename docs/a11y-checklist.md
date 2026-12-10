# Accessibility Checklist - WCAG 2.1 AA

## Automated Checks
```bash
npm run lint:a11y
```

## Manual Testing Tasks

### Keyboard Navigation
- [ ] Can navigate entire app using Tab/Enter
- [ ] All interactive elements have focus indicators
- [ ] Can access game board with arrow keys
- [ ] Screen readers announce button states

### Color Contrast
- [ ] Text on buttons ≥ 4.5:1 (AA)
- [ ] Links distinguishable from surrounding text
- [ ] Error messages distinguishable

### Screen Reader Testing
- [ ] Board cells have proper aria-label
- [ ] Game state announces when changed
- [ ] Loading spinners announced when appearing

### Focus Management
- [ ] Focus returns to trigger after action (e.g., cell click)
- [ ] No focus traps
- [ ] Skip links for long-form content

## WCAG Success Criteria

### 1.1.1 Non-text Content Level AAA
- [ ] Image alt text (if any)
- [ ] Icon buttons have roles

### 1.4.1 Use of Color Level A
- [ ] Don't rely on color alone

### 1.4.4 Resize Text Level AA
- [ ] Text scales to 200%

### 2.1.1 Keyboard Level A
- [ ] All functionality available via keyboard

### 2.1.2 No Keyboard Trap Level AA
- [ ] No trap focus states

### 4.1.2 Name, Role, Value Level A
- [ ] All interactive elements have names

### 4.1.3 Status Messages Level AA
- [ ] Loading states announced

## Accessibility Tests

Run these commands to check:
```bash
# Lint for a11y issues
npm run lint

# Manual test in browser
# Use NVDA/JAWS screen reader
# Navigate with keyboard only
# Verify all actions work

# Run axe-core if installed
npx axe src/
```

## Known Accessibility Issues
- [ ] Need to verify contrast ratios on deployed build
- [ ] Screen reader testing not yet run
- [ ] Keyboard-only navigation needs verification

## Next Steps
1. Run automated accessibility audit
2. Test with NVDA/JAWS screen readers
3. Fix any contrast issues
4. Add missing ARIA roles where needed
