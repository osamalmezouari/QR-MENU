const zodMessages = {
  errors: {
    invalid_type: "Verwacht {{expected}}, ontvangen {{received}}",
    invalid_type_received_undefined: "Verplicht",
    invalid_literal: "Ongeldige letterlijke waarde, verwacht {{expected}}",
    unrecognized_keys: "Niet-herkende sleutel(s) in object: {{- keys}}",
    invalid_union: "Ongeldige invoer",
    invalid_union_discriminator:
      "Ongeldige discriminatorwaarde. Verwacht {{- options}}",
    invalid_enum_value:
      "Ongeldige enum waarde. Verwacht {{- options}}, ontvangen '{{received}}'",
    invalid_arguments: "Ongeldige functie argumenten",
    invalid_return_type: "Ongeldig functie return type",
    invalid_date: "Ongeldige datum",
    custom: "Ongeldige invoer",
    invalid_intersection_types: "Intersectie resultaten konden niet worden samengevoegd",
    not_multiple_of: "Getal moet een veelvoud zijn van {{multipleOf}}",
    not_finite: "Getal moet eindig zijn",
    invalid_string: {
      email: "Ongeldig {{validation}}",
      url: "Ongeldig {{validation}}",
      uuid: "Ongeldig {{validation}}",
      cuid: "Ongeldig {{validation}}",
      regex: "Ongeldig",
      datetime: "Ongeldig {{validation}}",
      startsWith: 'Ongeldige invoer: moet beginnen met "{{startsWith}}"',
      endsWith: 'Ongeldige invoer: moet eindigen met "{{endsWith}}"',
    },
    too_small: {
      array: {
        exact: "Array moet precies {{minimum}} element(en) bevatten",
        inclusive: "Array moet minimaal {{minimum}} element(en) bevatten",
        not_inclusive: "Array moet meer dan {{minimum}} elementen bevatten",
      },
      string: {
        exact: "Tekst moet precies {{minimum}} karakter(s) bevatten",
        inclusive: "Tekst moet minimaal {{minimum}} karakter(s) bevatten",
        not_inclusive: "Tekst moet meer dan {{minimum}} karakters bevatten",
      },
      number: {
        exact: "Getal moet precies {{minimum}} zijn",
        inclusive: "Getal moet groter of gelijk zijn aan {{minimum}}",
        not_inclusive: "Getal moet groter zijn dan {{minimum}}",
      },
      set: {
        exact: "Ongeldige invoer",
        inclusive: "Ongeldige invoer",
        not_inclusive: "Ongeldige invoer",
      },
      date: {
        exact: "Datum moet precies {{- minimum, datetime}} zijn",
        inclusive:
          "Datum moet groter of gelijk zijn aan {{- minimum, datetime}}",
        not_inclusive: "Datum moet groter zijn dan {{- minimum, datetime}}",
      },
    },
    too_big: {
      array: {
        exact: "Array moet precies {{maximum}} element(en) bevatten",
        inclusive: "Array mag maximaal {{maximum}} element(en) bevatten",
        not_inclusive: "Array moet minder dan {{maximum}} elementen bevatten",
      },
      string: {
        exact: "Tekst moet precies {{maximum}} karakter(s) bevatten",
        inclusive: "Tekst mag maximaal {{maximum}} karakter(s) bevatten",
        not_inclusive: "Tekst moet minder dan {{maximum}} karakters bevatten",
      },
      number: {
        exact: "Getal moet precies {{maximum}} zijn",
        inclusive: "Getal moet kleiner of gelijk zijn aan {{maximum}}",
        not_inclusive: "Getal moet kleiner zijn dan {{maximum}}",
      },
      set: {
        exact: "Ongeldige invoer",
        inclusive: "Ongeldige invoer",
        not_inclusive: "Ongeldige invoer",
      },
      date: {
        exact: "Datum moet precies {{- maximum, datetime}} zijn",
        inclusive:
          "Datum moet kleiner of gelijk zijn aan {{- maximum, datetime}}",
        not_inclusive: "Datum moet kleiner zijn dan {{- maximum, datetime}}",
      },
    },
  },
  validations: {
    email: "e-mail",
    url: "url",
    uuid: "uuid",
    cuid: "cuid",
    regex: "regex",
    datetime: "datum-tijd",
  },
  types: {
    function: "functie",
    number: "getal",
    string: "tekst",
    nan: "nan",
    integer: "geheel getal",
    float: "decimaal",
    boolean: "boolean",
    date: "datum",
    bigint: "bigint",
    undefined: "undefined",
    symbol: "symbol",
    null: "null",
    array: "array",
    object: "object",
    unknown: "onbekend",
    promise: "promise",
    void: "void",
    never: "never",
    map: "map",
    set: "set",
  },
};

export default zodMessages;
