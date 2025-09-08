import { createElement } from "react";
import { CMSComponentSchema, CMSComponentsTypes } from "./types";

function createComponentNode({
  component,
  index,
  CMSComponents
}: {
  component: CMSComponentSchema;
  index: number;
  CMSComponents: CMSComponentsTypes;
}) {
  if (component.__component) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const componentProps: any = {};
    componentProps.key = `${index}`;
    Object.keys(component).forEach((key) => {
      const propValue = component[key];
      componentProps[key] = propValue;
    });

    return createElement(
      CMSComponents[component.__component] || component.__component,
      componentProps,
      index
    );
  }

  return null;
}

export const parseComponent = ({
  cmsComponentSchema,
  CMSComponents
}: {
  cmsComponentSchema: Array<CMSComponentSchema>;
  CMSComponents: CMSComponentsTypes;
}) => {
  let components = null;

  if (Array.from(cmsComponentSchema).length) {
    components = cmsComponentSchema.map((component, index) => {
      try {
        return createComponentNode({
          component,
          index,
          CMSComponents
        });
      } catch {
        return null;
      }
    });
  }

  return components;
};
