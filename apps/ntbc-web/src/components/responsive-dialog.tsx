"use client";

import {forwardRef} from "react";
import {useMediaQuery} from "usehooks-ts";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import React from "react";
import {cn} from "@/lib/utils";

type ResponsiveDialogProps = React.ComponentPropsWithoutRef<typeof Drawer> &
  React.ComponentPropsWithoutRef<typeof Dialog>;

const ResponsiveContext = React.createContext<{isMobile: boolean}>({
  isMobile: false,
});

const useResponsiveContext = () => {
  const context = React.useContext(ResponsiveContext);
  if (!context) {
    throw new Error(
      "Responsive components cannot be rendered outside the Responsive Context"
    );
  }
  return context;
};

const ResponsiveDialog = ({...props}: ResponsiveDialogProps) => {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const Comp = isDesktop ? Dialog : Drawer;

  return (
    <ResponsiveContext.Provider value={{isMobile: !isDesktop}}>
      <Comp {...props} />
    </ResponsiveContext.Provider>
  );
};
ResponsiveDialog.displayName = "ResponsiveDialog";

const ResponsiveDialogTrigger = forwardRef<
  React.ComponentRef<typeof DrawerTrigger>,
  React.ComponentPropsWithoutRef<typeof DrawerTrigger> &
    React.ComponentPropsWithoutRef<typeof DialogTrigger>
>(({...props}, ref) => {
  const {isMobile} = useResponsiveContext();

  const Comp = isMobile ? DrawerTrigger : DialogTrigger;

  return <Comp {...props} ref={ref} />;
});
ResponsiveDialogTrigger.displayName = "ResponsiveDialogTrigger";

const ResponsiveDialogContent = forwardRef<
  React.ComponentRef<typeof DrawerContent>,
  React.ComponentPropsWithoutRef<typeof DrawerContent> &
    React.ComponentPropsWithoutRef<typeof DialogContent>
>(({className, ...props}, ref) => {
  const {isMobile} = useResponsiveContext();

  const Comp = isMobile ? DrawerContent : DialogContent;

  return (
    <Comp
      {...props}
      ref={ref}
      className={cn(
        className,
        "flex flex-col gap-0 p-0 max-h-[calc(100vh-4rem)] sm:max-w-lg [&>button:last-child]:top-3.5",
        !isMobile && "max-h-[min(640px,80vh)]"
      )}
    />
  );
});
ResponsiveDialogContent.displayName = "ResponsiveDialogContent";

const ResponsiveDialogHeader = ({
  ...props
}: React.ComponentPropsWithoutRef<typeof DrawerHeader> &
  React.ComponentPropsWithoutRef<typeof DialogHeader>) => {
  const {isMobile} = useResponsiveContext();

  const Comp = isMobile ? DrawerHeader : DialogHeader;

  return <Comp {...props} />;
};
ResponsiveDialogHeader.displayName = "ResponsiveDialogHeader";

const ResponsiveDialogTitle = forwardRef<
  React.ComponentRef<typeof DrawerTitle>,
  React.ComponentPropsWithoutRef<typeof DrawerTitle> &
    React.ComponentPropsWithoutRef<typeof DialogTitle>
>(({...props}, ref) => {
  const {isMobile} = useResponsiveContext();

  const Comp = isMobile ? DrawerTitle : DialogTitle;

  return <Comp ref={ref} {...props} />;
});
ResponsiveDialogTitle.displayName = "ResponsiveDialogTitle";

const ResponsiveDialogDescription = forwardRef<
  React.ComponentRef<typeof DrawerDescription>,
  React.ComponentPropsWithoutRef<typeof DrawerDescription> &
    React.ComponentPropsWithoutRef<typeof DialogDescription>
>(({...props}, ref) => {
  const {isMobile} = useResponsiveContext();

  const Comp = isMobile ? DrawerDescription : DialogDescription;

  return <Comp ref={ref} {...props} />;
});
ResponsiveDialogDescription.displayName = "ResponsiveDialogDescription";

const ResponsiveDialogFooter = ({
  ...props
}: React.ComponentPropsWithoutRef<typeof DrawerFooter> &
  React.ComponentPropsWithoutRef<typeof DialogFooter>) => {
  const {isMobile} = useResponsiveContext();

  const Comp = isMobile ? DrawerFooter : DialogFooter;

  return <Comp {...props} />;
};
ResponsiveDialogFooter.displayName = "ResponsiveDialogFooter";

const ResponsiveDialogClose = forwardRef<
  React.ComponentRef<typeof DrawerClose>,
  React.ComponentPropsWithoutRef<typeof DrawerClose> &
    React.ComponentPropsWithoutRef<typeof DialogClose>
>(({...props}, ref) => {
  const {isMobile} = useResponsiveContext();

  return isMobile ? <DrawerClose ref={ref} {...props} /> : null;
});
ResponsiveDialogClose.displayName = "ResponsiveDialogClose";

export {
  ResponsiveDialog,
  ResponsiveDialogTrigger,
  ResponsiveDialogContent,
  ResponsiveDialogHeader,
  ResponsiveDialogClose,
  ResponsiveDialogFooter,
  ResponsiveDialogTitle,
  ResponsiveDialogDescription,
};
