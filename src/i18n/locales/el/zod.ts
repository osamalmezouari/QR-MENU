const zodMessages = {
  errors: {
    invalid_type: "Αναμενόταν {{expected}}, ελήφθη {{received}}",
    invalid_type_received_undefined: "Απαιτείται",
    invalid_literal: "Μη έγκυρη σταθερή τιμή, αναμενόταν {{expected}}",
    unrecognized_keys: "Μη αναγνωρισμένο(α) κλειδί(ά) στο αντικείμενο: {{- keys}}",
    invalid_union: "Μη έγκυρη είσοδος",
    invalid_union_discriminator:
      "Μη έγκυρη τιμή διαχωριστή. Αναμενόταν {{- options}}",
    invalid_enum_value:
      "Μη έγκυρη τιμή enum. Αναμενόταν {{- options}}, ελήφθη '{{received}}'",
    invalid_arguments: "Μη έγκυρα ορίσματα συνάρτησης",
    invalid_return_type: "Μη έγκυρος τύπος επιστροφής συνάρτησης",
    invalid_date: "Μη έγκυρη ημερομηνία",
    custom: "Μη έγκυρη είσοδος",
    invalid_intersection_types: "Τα αποτελέσματα τομής δεν μπορούσαν να συγχωνευθούν",
    not_multiple_of: "Ο αριθμός πρέπει να είναι πολλαπλάσιο του {{multipleOf}}",
    not_finite: "Ο αριθμός πρέπει να είναι πεπερασμένος",
    invalid_string: {
      email: "Μη έγκυρο {{validation}}",
      url: "Μη έγκυρο {{validation}}",
      uuid: "Μη έγκυρο {{validation}}",
      cuid: "Μη έγκυρο {{validation}}",
      regex: "Μη έγκυρο",
      datetime: "Μη έγκυρο {{validation}}",
      startsWith: 'Μη έγκυρη είσοδος: πρέπει να ξεκινά με "{{startsWith}}"',
      endsWith: 'Μη έγκυρη είσοδος: πρέπει να τελειώνει με "{{endsWith}}"',
    },
    too_small: {
      array: {
        exact: "Ο πίνακας πρέπει να περιέχει ακριβώς {{minimum}} στοιχείο(α)",
        inclusive: "Ο πίνακας πρέπει να περιέχει τουλάχιστον {{minimum}} στοιχείο(α)",
        not_inclusive: "Ο πίνακας πρέπει να περιέχει περισσότερα από {{minimum}} στοιχεία",
      },
      string: {
        exact: "Το κείμενο πρέπει να περιέχει ακριβώς {{minimum}} χαρακτήρα(ες)",
        inclusive: "Το κείμενο πρέπει να περιέχει τουλάχιστον {{minimum}} χαρακτήρα(ες)",
        not_inclusive: "Το κείμενο πρέπει να περιέχει πάνω από {{minimum}} χαρακτήρες",
      },
      number: {
        exact: "Ο αριθμός πρέπει να είναι ακριβώς {{minimum}}",
        inclusive: "Ο αριθμός πρέπει να είναι μεγαλύτερος ή ίσος με {{minimum}}",
        not_inclusive: "Ο αριθμός πρέπει να είναι μεγαλύτερος από {{minimum}}",
      },
      set: {
        exact: "Μη έγκυρη είσοδος",
        inclusive: "Μη έγκυρη είσοδος",
        not_inclusive: "Μη έγκυρη είσοδος",
      },
      date: {
        exact: "Η ημερομηνία πρέπει να είναι ακριβώς {{- minimum, datetime}}",
        inclusive:
          "Η ημερομηνία πρέπει να είναι μεγαλύτερη ή ίση με {{- minimum, datetime}}",
        not_inclusive: "Η ημερομηνία πρέπει να είναι μεγαλύτερη από {{- minimum, datetime}}",
      },
    },
    too_big: {
      array: {
        exact: "Ο πίνακας πρέπει να περιέχει ακριβώς {{maximum}} στοιχείο(α)",
        inclusive: "Ο πίνακας πρέπει να περιέχει το πολύ {{maximum}} στοιχείο(α)",
        not_inclusive: "Ο πίνακας πρέπει να περιέχει λιγότερα από {{maximum}} στοιχεία",
      },
      string: {
        exact: "Το κείμενο πρέπει να περιέχει ακριβώς {{maximum}} χαρακτήρα(ες)",
        inclusive: "Το κείμενο πρέπει να περιέχει το πολύ {{maximum}} χαρακτήρα(ες)",
        not_inclusive: "Το κείμενο πρέπει να περιέχει λιγότερους από {{maximum}} χαρακτήρες",
      },
      number: {
        exact: "Ο αριθμός πρέπει να είναι ακριβώς {{maximum}}",
        inclusive: "Ο αριθμός πρέπει να είναι μικρότερος ή ίσος με {{maximum}}",
        not_inclusive: "Ο αριθμός πρέπει να είναι μικρότερος από {{maximum}}",
      },
      set: {
        exact: "Μη έγκυρη είσοδος",
        inclusive: "Μη έγκυρη είσοδος",
        not_inclusive: "Μη έγκυρη είσοδος",
      },
      date: {
        exact: "Η ημερομηνία πρέπει να είναι ακριβώς {{- maximum, datetime}}",
        inclusive:
          "Η ημερομηνία πρέπει να είναι μικρότερη ή ίση με {{- maximum, datetime}}",
        not_inclusive: "Η ημερομηνία πρέπει να είναι μικρότερη από {{- maximum, datetime}}",
      },
    },
  },
  validations: {
    email: "email",
    url: "url",
    uuid: "uuid",
    cuid: "cuid",
    regex: "regex",
    datetime: "ημερομηνία-ώρα",
  },
  types: {
    function: "συνάρτηση",
    number: "αριθμός",
    string: "κείμενο",
    nan: "nan",
    integer: "ακέραιος",
    float: "δεκαδικός",
    boolean: "boolean",
    date: "ημερομηνία",
    bigint: "bigint",
    undefined: "undefined",
    symbol: "symbol",
    null: "null",
    array: "πίνακας",
    object: "αντικείμενο",
    unknown: "άγνωστο",
    promise: "promise",
    void: "void",
    never: "never",
    map: "map",
    set: "set",
  },
};

export default zodMessages;
