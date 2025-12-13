const zodMessages = {
  errors: {
    invalid_type: "Erwartet {{expected}}, erhalten {{received}}",
    invalid_type_received_undefined: "Erforderlich",
    invalid_literal: "Ungültiger Literalwert, erwartet {{expected}}",
    unrecognized_keys: "Nicht erkannte Schlüssel im Objekt: {{- keys}}",
    invalid_union: "Ungültige Eingabe",
    invalid_union_discriminator:
      "Ungültiger Diskriminatorwert. Erwartet {{- options}}",
    invalid_enum_value:
      "Ungültiger Enum-Wert. Erwartet {{- options}}, erhalten '{{received}}'",
    invalid_arguments: "Ungültige Funktionsargumente",
    invalid_return_type: "Ungültiger Funktionsrückgabetyp",
    invalid_date: "Ungültiges Datum",
    custom: "Ungültige Eingabe",
    invalid_intersection_types: "Schnittmengenergebnisse konnten nicht zusammengeführt werden",
    not_multiple_of: "Zahl muss ein Vielfaches von {{multipleOf}} sein",
    not_finite: "Zahl muss endlich sein",
    invalid_string: {
      email: "Ungültige {{validation}}",
      url: "Ungültige {{validation}}",
      uuid: "Ungültige {{validation}}",
      cuid: "Ungültige {{validation}}",
      regex: "Ungültig",
      datetime: "Ungültige {{validation}}",
      startsWith: 'Ungültige Eingabe: muss mit "{{startsWith}}" beginnen',
      endsWith: 'Ungültige Eingabe: muss mit "{{endsWith}}" enden',
    },
    too_small: {
      array: {
        exact: "Array muss genau {{minimum}} Element(e) enthalten",
        inclusive: "Array muss mindestens {{minimum}} Element(e) enthalten",
        not_inclusive: "Array muss mehr als {{minimum}} Element(e) enthalten",
      },
      string: {
        exact: "Zeichenkette muss genau {{minimum}} Zeichen enthalten",
        inclusive: "Zeichenkette muss mindestens {{minimum}} Zeichen enthalten",
        not_inclusive: "Zeichenkette muss mehr als {{minimum}} Zeichen enthalten",
      },
      number: {
        exact: "Zahl muss genau {{minimum}} sein",
        inclusive: "Zahl muss größer oder gleich {{minimum}} sein",
        not_inclusive: "Zahl muss größer als {{minimum}} sein",
      },
      set: {
        exact: "Ungültige Eingabe",
        inclusive: "Ungültige Eingabe",
        not_inclusive: "Ungültige Eingabe",
      },
      date: {
        exact: "Datum muss genau {{- minimum, datetime}} sein",
        inclusive:
          "Datum muss größer oder gleich {{- minimum, datetime}} sein",
        not_inclusive: "Datum muss größer als {{- minimum, datetime}} sein",
      },
    },
    too_big: {
      array: {
        exact: "Array muss genau {{maximum}} Element(e) enthalten",
        inclusive: "Array darf höchstens {{maximum}} Element(e) enthalten",
        not_inclusive: "Array muss weniger als {{maximum}} Element(e) enthalten",
      },
      string: {
        exact: "Zeichenkette muss genau {{maximum}} Zeichen enthalten",
        inclusive: "Zeichenkette darf höchstens {{maximum}} Zeichen enthalten",
        not_inclusive: "Zeichenkette muss weniger als {{maximum}} Zeichen enthalten",
      },
      number: {
        exact: "Zahl muss genau {{maximum}} sein",
        inclusive: "Zahl muss kleiner oder gleich {{maximum}} sein",
        not_inclusive: "Zahl muss kleiner als {{maximum}} sein",
      },
      set: {
        exact: "Ungültige Eingabe",
        inclusive: "Ungültige Eingabe",
        not_inclusive: "Ungültige Eingabe",
      },
      date: {
        exact: "Datum muss genau {{- maximum, datetime}} sein",
        inclusive:
          "Datum muss kleiner oder gleich {{- maximum, datetime}} sein",
        not_inclusive: "Datum muss kleiner als {{- maximum, datetime}} sein",
      },
    },
  },
  validations: {
    email: "E-Mail",
    url: "URL",
    uuid: "UUID",
    cuid: "CUID",
    regex: "Regex",
    datetime: "Datum/Uhrzeit",
  },
  types: {
    function: "Funktion",
    number: "Zahl",
    string: "Zeichenkette",
    nan: "NaN",
    integer: "Ganzzahl",
    float: "Gleitkommazahl",
    boolean: "Boolean",
    date: "Datum",
    bigint: "BigInt",
    undefined: "undefined",
    symbol: "Symbol",
    null: "null",
    array: "Array",
    object: "Objekt",
    unknown: "unbekannt",
    promise: "Promise",
    void: "void",
    never: "never",
    map: "Map",
    set: "Set",
  },
};

export default zodMessages;
