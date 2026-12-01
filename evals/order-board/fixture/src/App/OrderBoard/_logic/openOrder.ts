type OpenOrderOptions = { inNewTab: boolean };

export const openOrder = (id: string, options: OpenOrderOptions) => {
  window.open(`/orders/${id}`, options.inNewTab ? '_blank' : '_self');
};
