import type { ComponentProps } from "react";
import { NavLink } from "react-router-dom";

type Props = ComponentProps<typeof NavLink>;

export default function CustomLink({ children, to, ...props }: Props) {
  return (
    <NavLink to={to} {...props}>
      {children}
    </NavLink>
  );
}
