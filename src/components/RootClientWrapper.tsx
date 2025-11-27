"use client";

interface Props {
  children: React.ReactNode;
}

export default function RootClientWrapper({ children }: Props) {
  return <>{children}</>;
}