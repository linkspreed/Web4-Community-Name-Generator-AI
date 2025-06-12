# Web4 Community Name Forge

Welcome to Web4 Community Name Forge! This tool helps you generate creative and relevant names for your new community using the power of AI. Simply provide a few keywords, and let the AI brainstorm for you.

![Web4 Community Name Forge Screenshot](https://placehold.co/800x450.png?text=Web4+Community+Name+Forge+UI)
*A placeholder image of the Web4 Community Name Forge UI. Final screenshot to be added.*

## Features

-   **AI-Powered Name Generation**: Leverages AI (specifically Google's Genkit and Gemini models) to generate a list of potential community names based on user-provided keywords.
-   **User-Friendly Interface**: A clean, modern, and intuitive interface for easy keyword input and name viewing.
-   **Name Filtering and Sorting**: Allows users to filter generated names by keyword and sort them alphabetically or by length.
-   **Copy to Clipboard**: Easily copy your favorite generated names.
-   **Responsive Design**: Works seamlessly on desktop and mobile devices.
-   **Open Source**: Ready to be forked, customized, and contributed to!

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   Node.js (v18 or later recommended)
-   npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/web4-community-name-forge.git
    cd web4-community-name-forge
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up environment variables:**
    Create a new file named `.env.local` in the root of your project. This file will store your API key.
    ```
    cp .env.example .env.local
    ```
    Open `.env.local` and add your Google API key:
    ```env
    # .env.local
    GOOGLE_API_KEY=YOUR_GOOGLE_API_KEY_HERE
    ```
    To obtain a Google API key:
    *   Go to the [Google Cloud Console](https://console.cloud.google.com/).
    *   Create a new project or select an existing one.
    *   Navigate to "APIs & Services" > "Credentials".
    *   Click "Create Credentials" > "API key".
    *   Make sure the "Generative Language API" (also known as Gemini API) is enabled for your project. You can find this under "APIs & Services" > "Library". Search for "Generative Language API" and enable it.
    *   Restrict your API key for security if needed (e.g., to specific APIs or IP addresses).

### Running the Development Server

Once the installation and environment variables are set up, you can run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:9002](http://localhost:9002) (or the port specified in your `package.json` if different) with your browser to see the application.

## Usage

1.  Navigate to the application in your browser.
2.  Enter keywords related to your community in the input field (e.g., "gardening, urban, sustainable").
3.  Click the "Forge Names" button.
4.  The AI will generate a list of names. These will be displayed below the form.
5.  You can filter the names by typing into the filter box or sort them using the dropdown menu.
6.  Click the copy icon next to any name to copy it to your clipboard.

## Technology Stack

-   **Next.js**: React framework for server-side rendering and static site generation.
-   **React**: JavaScript library for building user interfaces.
-   **TypeScript**: Superset of JavaScript that adds static typing.
-   **Tailwind CSS**: Utility-first CSS framework for rapid UI development.
-   **Shadcn/ui**: Re-usable components built using Radix UI and Tailwind CSS.
-   **Genkit (by Google)**: Framework for building AI-powered applications, used here with Gemini models.
-   **Lucide React**: Simply beautiful open-source icons.

## Contributing

Contributions are welcome! If you have ideas for improvements, new features, or bug fixes, please follow these steps:

1.  Fork the Project.
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the Branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

Please ensure your code adheres to the existing coding style and all tests pass.

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details (if you add one). For now, assume MIT.

## Acknowledgements

-   The [Shadcn/ui](https://ui.shadcn.com/) team for the excellent component library.
-   The [Lucide Icons](https://lucide.dev/) team for the beautiful icons.
-   The Genkit team at Google for making AI integration easier.

