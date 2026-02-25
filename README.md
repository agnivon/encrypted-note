# 🔒 Encrypted Note

A modern, secure, and privacy-focused web application for storing and sharing encrypted notes. Built with Next.js 15, TypeScript, and MongoDB, it ensures that your sensitive data remains private by performing all encryption and decryption operations locally in your browser.

## ✨ Features

- **End-to-End Privacy:** Plaintext content and passwords never touch the server.
- **AES-256 Encryption:** Secure your notes with industry-standard encryption.
- **Zero-Knowledge Architecture:** The server stores encrypted blobs and a cryptographic digest for integrity, but cannot read your data.
- **Unique Shareable Links:** Each note is accessible via a unique, customizable code.
- **Dark Mode Support:** Beautifully designed UI with seamless dark/light mode transitions.
- **Real-time Validation:** Character limits and password strength checks.
- **Secure Deletion:** Notes can only be deleted or modified by providing the correct password.

## 🛡️ Security Model

This project employs a robust security model to ensure maximum privacy:

1.  **Client-Side Encryption:** When you set a password, your note is encrypted using `AES-256` in your browser.
2.  **Integrity Verification:** A cryptographic digest is generated using `HMAC-SHA512(SHA256(code + content), password)`.
3.  **Authentication without Passwords:** The server uses this digest to verify authorization for updates and deletions. You only provide the "Proof of Knowledge" (the digest), never the password itself.
4.  **Data at Rest:** Even if the database is compromised, the content remains encrypted and unreadable without your specific password.

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Database:** [MongoDB](https://www.mongodb.com/) via [Prisma ORM](https://www.prisma.io/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Components:** [Radix UI](https://www.radix-ui.com/) & [Lucide Icons](https://lucide.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **State Management:** [TanStack Query v5](https://tanstack.com/query/latest) & [Immer](https://immerjs.github.io/immer/)
- **Testing:** [Jest](https://jestjs.io/) & [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB instance (Local or Atlas)
- Yarn or NPM

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/encrypted-note.git
    cd encrypted-note
    ```

2.  **Install dependencies:**
    ```bash
    yarn install
    ```

3.  **Environment Variables:**
    Create a `.env` file in the root directory:
    ```env
    DATABASE_URL="mongodb+srv://..."
    NEXT_PUBLIC_APP_URL="http://localhost:3000"
    ```

4.  **Database Setup:**
    ```bash
    npx prisma generate
    npx prisma db push
    ```

5.  **Run the development server:**
    ```bash
    yarn dev
    ```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🧪 Testing

The project includes a comprehensive suite of unit and integration tests.

```bash
# Run all tests
yarn test

# Run tests in watch mode
yarn test:watch
```

## 📁 Project Structure

- `src/app/api`: Serverless API routes for note persistence.
- `src/components/feature`: Feature-specific logic (Note editor, Theme switching).
- `src/components/ui`: Reusable primitive UI components.
- `src/hooks/data`: Custom TanStack Query hooks for data fetching.
- `src/utils.ts`: Core cryptographic and utility functions.
- `prisma/`: Database schema definitions.

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
