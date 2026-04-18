"use client";

import {
  CompassIcon,
  HomeIcon,
  LoaderIcon,
  SparkleIcon,
} from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";
import { Suspense } from "react";
import CustomUserButton from "./custom-user-buttom";

const Logo = () => {
  return (
    <Link href="" className="flex items-center gap-2 group:">
      <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
        <SparkleIcon className="size-4 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold">
        i <span className="text-primary">Built</span>This
      </span>
    </Link>
  );
};

export default function Header() {
  {
    /**const isSignedIn = false; */
  }
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="wrapper px-12">
        <div className="h-16 flex items-center justify-between">
          <Logo />
          <nav className="flex items-center gap-1">
            <Link
              href="/"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              <HomeIcon />
              <span>Home</span>
            </Link>
            <Link
              href="/explore"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              <CompassIcon />
              <span>Explore</span>
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Suspense
              fallback={
                <div>
                  <LoaderIcon className="size-4 animate-spin"></LoaderIcon>
                </div>
              }
            >
              <SignedOut>
                <SignInButton />
                <SignUpButton>
                  <Button>Sign Up</Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Button asChild>
                  <Link href="/submit">
                    <SparkleIcon className="size-4" />
                    Submit Project
                  </Link>
                </Button>
                <CustomUserButton />
              </SignedIn>
            </Suspense>

            {/**
                  {isSignedIn ? (
                    <>
                      <Button asChild>
                        <Link href="/submit">
                          <SparkleIcon className="size-4" />
                          Submit Project
                        </Link>
                      </Button>
                      {** Clerk User *}
                      <Button variant={"ghost"}>
                        <UserIcon className="size-4" />
                      </Button>
                      
                  
                    </>
                  ) : (
                    <>
                      {/** 
                      <Button variant="ghost">Sign In</Button>
                      <Button>Sign Up</Button> 
                      
                      <SignIn />
                      <SignUp />
                    </>
                  )}
              */}
          </div>
        </div>
      </div>
    </header>
  );
}
