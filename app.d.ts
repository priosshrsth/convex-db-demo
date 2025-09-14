import type { FC, SVGProps } from "react";
import "@tanstack/react-table";
import type { RowData } from "@tanstack/table-core";

declare module "*.svg" {
  const ReactComponent: FC<SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }

  type IPreBuildFunction = () => Promise<unknown>;
}

// This import is necessary for module augmentation.
// It allows us to extend the 'Props' interface in the 'react-select/base' module
// and add our custom property 'myCustomProp' to it.

declare module "react-select/base" {
  export interface Props<Option, _IsMulti extends boolean, _Group extends GroupBase<Option>> {
    hasError?: boolean;
  }
}

declare module "@tanstack/react-table" {
  interface ColumnMeta<_TData extends RowData, _TValue> {
    className: string;
  }
}
