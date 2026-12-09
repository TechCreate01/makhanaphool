import type { Metadata } from "next";
import { Account } from "@/components/account";

export const metadata: Metadata = {
  title: "Your Account",
  description: "View orders, save delivery details and manage your makhana subscription preferences.",
  robots: { index: false, follow: true },
};

export default function AccountPage() {
  return <Account />;
}
