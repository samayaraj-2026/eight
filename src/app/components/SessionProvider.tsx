
"use client";

import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function AuthSessionProvider({ children }: Props): React.ReactElement {
  return <SessionProvider>{children}</SessionProvider>;
}
