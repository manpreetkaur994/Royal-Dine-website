# TODO - Make Website Static for GitHub Pages

## Task Summary
Convert this restaurant booking website to a fully static site that can be hosted on GitHub Pages.

## Steps to Complete

- [x] 1. Fix CSS link in index.html (change from `style.css` to correct path)
- [x] 2. Fix image paths in index.html to use correct relative paths
- [x] 3. Create root index.html for GitHub Pages deployment
- [x] 4. Test the static site works locally
- [x] 5. Provide deployment instructions for GitHub Pages

## Current Issues Found
- `public/index.html` references `style.css` but styles are in `src/styles.css` ✓ FIXED
- Image paths use `assets/` - now correctly set to root-level paths ✓ FIXED

## Deployment Instructions
1. Push the `restaurant-booking` folder to a GitHub repository
2. Go to Repository Settings → Pages
3. Select "main" branch as source
4. Your site will be available at: `https://yourusername.github.io/repository-name/`

