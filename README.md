# KiraPay Next.js Starter 🚀

A modern, production-ready Next.js starter template for integrating KiraPay payment buttons into your application. Built with Next.js 15, TypeScript, and Tailwind CSS.

![KiraPay Next.js Starter](https://img.shields.io/badge/Next.js-15.5.3-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![KiraPay SDK](https://img.shields.io/badge/KiraPay-1.0.16-green?style=flat-square)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- A KiraPay API key ([Get one here](https://dashboard.kira-pay.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/nextjs-kirapay-sdk-starter.git
   cd nextjs-kirapay-sdk-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```bash
   cp .env.example .env.local
   ```

   Then add your KiraPay API key:
   ```env
   NEXT_PUBLIC_KIRAPAY_API_KEY=your_kirapay_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

### Creating a Payment Button

1. Enter a **title** for your payment (e.g., "Premium Subscription")
2. Enter the **price** in USD (e.g., 99.99)
3. Click **"Create Payment Button"**
4. Your payment button will appear in the list on the right

### Testing Payment Flow

1. Click any generated payment button
2. The KiraPay checkout modal will open
3. Complete the test payment flow

### Managing Buttons

- **View all buttons** - All created buttons appear in the right panel
- **Remove a button** - Click the trash icon on any button card
- **Update button info** - Title and price are displayed for each button

## 🏗️ Project Structure

```
nextjs-kirapay-sdk-starter/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx             # Main payment page
│   │   └── globals.css          # Global styles
│   └── lib/
│       └── utils.ts             # Utility functions
├── public/                      # Static assets
├── .env.example                 # Environment variables template
├── .env.local                   # Your environment variables (create this)
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_KIRAPAY_API_KEY` | Your KiraPay API key | Yes |

### KiraPay SDK Import

This starter uses a **direct ESM import** to avoid module resolution issues:

```typescript
import { ButtonDynamicPrice } from 'kirapay-merchant-sdk/dist/kirapay-merchant-sdk.esm.js';
```

## 📚 API Reference

### ButtonDynamicPrice

The main class for creating payment buttons.

```typescript
interface ButtonDynamicPriceConfig {
  price: number;                    // Payment amount in USD
  apiKey: string;                   // Your KiraPay API key
  customOrderId?: string;           // Optional custom order ID
  title?: string;                   // Button text
  className?: string;               // CSS class name
  style?: {                         // Inline styles
    [key: string]: string | number;
  };
  loading?: boolean;                // Initial loading state
}

const button = new ButtonDynamicPrice(config);
```

### Methods

- `render()` - Returns the DOM element to insert into your page
- `destroy()` - Cleans up the button and closes any open modals
- `setLoading(loading: boolean)` - Updates the loading state
- `updatePrice(price: number)` - Updates the payment amount

## 🎨 Customization

### Styling Payment Buttons

Customize button appearance in `src/app/page.tsx`:

```typescript
const buttonInstance = new ButtonDynamicPrice({
  price: Number(price),
  apiKey: apiKey,
  title: `Pay $${price}`,
  style: {
    backgroundColor: '#10b981',  // Custom color
    color: 'white',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.2s ease'
  }
});
```

### Modifying the UI

The main UI is in `src/app/page.tsx`. It uses Tailwind CSS for styling:

- **Form section** - Left panel for creating buttons
- **List section** - Right panel showing created buttons
- **Info footer** - Bottom section with usage instructions

## 🐛 Troubleshooting

### Issue: "Export ButtonDynamicPrice doesn't exist"

**Solution:** Make sure you're using the direct ESM import:
```typescript
import { ButtonDynamicPrice } from 'kirapay-merchant-sdk/dist/kirapay-merchant-sdk.esm.js';
```

### Issue: "API Key Missing" error

**Solution:**
1. Create a `.env.local` file in the root directory
2. Add your API key: `NEXT_PUBLIC_KIRAPAY_API_KEY=your_key_here`
3. Restart the dev server

### Issue: Build errors with Turbopack

**Solution:**
1. Clear the `.next` folder: `rm -rf .next`
2. Reinstall dependencies: `npm install`
3. Restart the server: `npm run dev`

## 📦 Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🔗 Resources

- [KiraPay Documentation](https://docs.kirapay.com)
- [KiraPay SDK on npm](https://www.npmjs.com/package/kirapay-merchant-sdk)

## 💬 Support

- 📧 Email: devrel@kira-pay.com

---

Made with ❤️ by the KiraPay Team
