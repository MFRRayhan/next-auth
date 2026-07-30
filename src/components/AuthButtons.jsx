"use client";
import Link from "next/link";
import LoginButton from "./LoginButton";
import { signOut, useSession } from "next-auth/react";

export default function AuthButtons() {
  const session = useSession();
  // console.log(session);

  return (
    <div className="flex gap-5">
      {session.status === "authenticated" ? (
        <button onClick={() => signOut()} className="btn">
          Logout
        </button>
      ) : (
        <>
          <LoginButton></LoginButton>
          <Link href={"/register"} className="btn">
            Register
          </Link>
        </>
      )}
    </div>
  );
}
