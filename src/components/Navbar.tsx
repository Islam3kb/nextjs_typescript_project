"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";

const Navbar = ({ className }: { className?: string }) => {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div
      className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
    >
      <Menu setActive={setActive}>
        <Link href={"/"}>
          <MenuItem
            setActive={setActive}
            active={active}
            item="Home"
          ></MenuItem>
        </Link>
        <MenuItem setActive={setActive} active={active} item="Our Courses">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/courses">
              <span className="text-white  hover:border-b-2 hover:border-b-blue-600 py-1">
                All Courses
              </span>
            </HoveredLink>
            <HoveredLink href="/courses">
              {" "}
              <span className="text-white  hover:border-b-2 hover:border-b-blue-600 py-1">
                Basic Music Theory
              </span>
            </HoveredLink>
            <HoveredLink href="/courses">
              {" "}
              <span className="text-white  hover:border-b-2 hover:border-b-blue-600 py-1">
                Advanced Composition
              </span>
            </HoveredLink>
            <HoveredLink href="/courses">
              {" "}
              <span className="text-white  hover:border-b-2 hover:border-b-blue-600 py-1">
                Songwriting
              </span>
            </HoveredLink>
            <HoveredLink href="/courses">
              {" "}
              <span className="text-white  hover:border-b-2 hover:border-b-blue-600 py-1">
                Music Production
              </span>
            </HoveredLink>
          </div>
        </MenuItem>
        <Link href={"/contact"}>
          <MenuItem
            setActive={setActive}
            active={active}
            item="Contact Us"
          ></MenuItem>
        </Link>
      </Menu>
    </div>
  );
};

export default Navbar;
