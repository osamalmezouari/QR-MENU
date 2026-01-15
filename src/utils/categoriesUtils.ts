export const getCategoryTranslations = <
  T extends {
    categoriesTranslation: {
      name: string;
      languageId: string;
    }[];
  },
>({
  category,
  languageId,
}: {
  category: T;
  languageId: string;
}) => {
  const { categoriesTranslation } = category;
  const foundTranslation = categoriesTranslation.find(
    (translation) => translation.languageId === languageId,
  );
  const backupTranslation = categoriesTranslation?.[0] ?? {
    name: "-",
  };

  return foundTranslation?.name ?? backupTranslation.name;
};
