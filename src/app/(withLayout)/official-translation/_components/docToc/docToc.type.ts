type DocTocItem = { id: string; title: string };

export type DocTocProps = {
	items: DocTocItem[];
	/** mobile: آکاردئون بالای محتوا؛ aside: کارت ستون کناری دسکتاپ */
	variant: "mobile" | "aside";
};
