"use client";

import { useSession } from "next-auth/react";

export default function UserCard() {
  const session = useSession();
  // console.log(session);

  return (
    <div>
      <h2 className="text-4xl">User Client</h2>
      <div className="border rounded-xl p-5">{JSON.stringify(session)}</div>
    </div>
  );
}
