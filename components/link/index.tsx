import Link from "next/link";
import { usePathname } from "next/navigation";

const ActiveLink = (props: any) => {
  const currentRoute = usePathname();
  const { children } = props;

  return (
    <Link
      {...props}
      className={
        currentRoute === props?.href
          ? props?.className
            ? props.className + " active"
            : "active"
          : props?.className
      }
    >
      {children}
    </Link>
  );
};

export default ActiveLink;
