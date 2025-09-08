export type CMSComponentSchema = {
  __component: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [props: string]: any;
};

export type CMSComponentsTypes = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [__component: string]: React.FC<any>;
};
