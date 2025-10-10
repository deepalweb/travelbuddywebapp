# 🚀 TravelBuddy - Azure Static Web Apps Deployment Guide

## Prerequisites

1. **Azure Account**: Ensure you have an active Azure subscription
2. **GitHub Repository**: Your code should be in a GitHub repository
3. **Azure Static Web Apps CLI**: Already installed globally

## 🏗️ Build Configuration

The project is configured with:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **App Location**: `/` (root)
- **API Location**: `` (none - static only)

## 🌐 Local Development & Testing

### Option 1: Standard Vite Development
```bash
npm install
npm run dev
```
Access at: http://localhost:5173

### Option 2: Azure Static Web Apps Emulator
```bash
npm run deploy:local
```
Access at: http://localhost:4280

This simulates the Azure Static Web Apps environment locally.

## 📦 Production Deployment

### Automatic Deployment (Recommended)

1. **Push to GitHub**: The GitHub Actions workflow will automatically deploy when you push to the `main` branch

2. **GitHub Actions Configuration**: 
   - File: `.github/workflows/azure-static-web-apps-purple-bush-00415540f.yml`
   - Triggers on: Push to main, Pull Requests
   - Uses: Azure/static-web-apps-deploy@v1

### Manual Deployment

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy using SWA CLI**:
   ```bash
   swa deploy dist --env production
   ```

## 🔧 Configuration Files

### `staticwebapp.config.json`
- Handles routing for SPA
- Sets up fallback to index.html
- Configures MIME types and headers

### Key Features:
- ✅ Single Page Application routing
- ✅ Custom 404 handling
- ✅ Static asset optimization
- ✅ CORS configuration ready
- ✅ Cache control headers

## 🌍 Environment Variables

For production deployment, you may need to set:

```bash
# In Azure Static Web Apps Configuration
VITE_API_URL=https://your-api-endpoint.com
VITE_APP_ENV=production
```

## 📊 Performance Optimizations

The build includes:
- ✅ Code splitting
- ✅ Asset optimization
- ✅ Tree shaking
- ✅ Minification
- ✅ Modern ES modules

## 🔍 Troubleshooting

### Common Issues:

1. **Build Failures**: Check TypeScript errors
   ```bash
   npm run lint
   ```

2. **Routing Issues**: Ensure `staticwebapp.config.json` is properly configured

3. **Asset Loading**: Verify all imports use relative paths

### Debug Commands:
```bash
# Check build output
npm run build && ls -la dist/

# Test production build locally
npm run preview

# Test with SWA emulator
npm run deploy:local
```

## 📱 Mobile Optimization

The app is optimized for:
- ✅ Progressive Web App features
- ✅ Mobile-first responsive design
- ✅ Touch-friendly interactions
- ✅ Fast loading on mobile networks

## 🚀 Go Live Checklist

- [ ] Code pushed to main branch
- [ ] GitHub Actions workflow completed successfully
- [ ] Custom domain configured (if needed)
- [ ] SSL certificate active
- [ ] Performance testing completed
- [ ] Mobile responsiveness verified
- [ ] SEO meta tags configured

## 📞 Support

For deployment issues:
1. Check GitHub Actions logs
2. Review Azure Static Web Apps logs in Azure Portal
3. Test locally with SWA CLI first

---

**Happy Deploying! 🎉**