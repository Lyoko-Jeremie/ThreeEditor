var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/@stdlib/utils/define-property/lib/define_property.js
var require_define_property = __commonJS({
  "node_modules/@stdlib/utils/define-property/lib/define_property.js"(exports, module) {
    "use strict";
    var main = typeof Object.defineProperty === "function" ? Object.defineProperty : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/define-property/lib/has_define_property_support.js
var require_has_define_property_support = __commonJS({
  "node_modules/@stdlib/utils/define-property/lib/has_define_property_support.js"(exports, module) {
    "use strict";
    var defineProperty = require_define_property();
    function hasDefinePropertySupport() {
      try {
        defineProperty({}, "x", {});
        return true;
      } catch (err) {
        return false;
      }
    }
    module.exports = hasDefinePropertySupport;
  }
});

// node_modules/@stdlib/utils/define-property/lib/builtin.js
var require_builtin = __commonJS({
  "node_modules/@stdlib/utils/define-property/lib/builtin.js"(exports, module) {
    "use strict";
    var defineProperty = Object.defineProperty;
    module.exports = defineProperty;
  }
});

// node_modules/@stdlib/string/base/format-interpolate/lib/is_number.js
var require_is_number = __commonJS({
  "node_modules/@stdlib/string/base/format-interpolate/lib/is_number.js"(exports, module) {
    "use strict";
    function isNumber(value) {
      return typeof value === "number";
    }
    module.exports = isNumber;
  }
});

// node_modules/@stdlib/string/base/format-interpolate/lib/zero_pad.js
var require_zero_pad = __commonJS({
  "node_modules/@stdlib/string/base/format-interpolate/lib/zero_pad.js"(exports, module) {
    "use strict";
    function startsWithMinus(str) {
      return str[0] === "-";
    }
    function zeros(n) {
      var out = "";
      var i;
      for (i = 0; i < n; i++) {
        out += "0";
      }
      return out;
    }
    function zeroPad(str, width, right) {
      var negative = false;
      var pad = width - str.length;
      if (pad < 0) {
        return str;
      }
      if (startsWithMinus(str)) {
        negative = true;
        str = str.substr(1);
      }
      str = right ? str + zeros(pad) : zeros(pad) + str;
      if (negative) {
        str = "-" + str;
      }
      return str;
    }
    module.exports = zeroPad;
  }
});

// node_modules/@stdlib/string/base/format-interpolate/lib/format_integer.js
var require_format_integer = __commonJS({
  "node_modules/@stdlib/string/base/format-interpolate/lib/format_integer.js"(exports, module) {
    "use strict";
    var isNumber = require_is_number();
    var zeroPad = require_zero_pad();
    var lowercase = String.prototype.toLowerCase;
    var uppercase = String.prototype.toUpperCase;
    function formatInteger(token) {
      var base;
      var out;
      var i;
      switch (token.specifier) {
        case "b":
          base = 2;
          break;
        case "o":
          base = 8;
          break;
        case "x":
        case "X":
          base = 16;
          break;
        case "d":
        case "i":
        case "u":
        default:
          base = 10;
          break;
      }
      out = token.arg;
      i = parseInt(out, 10);
      if (!isFinite(i)) {
        if (!isNumber(out)) {
          throw new Error("invalid integer. Value: " + out);
        }
        i = 0;
      }
      if (i < 0 && (token.specifier === "u" || base !== 10)) {
        i = 4294967295 + i + 1;
      }
      if (i < 0) {
        out = (-i).toString(base);
        if (token.precision) {
          out = zeroPad(out, token.precision, token.padRight);
        }
        out = "-" + out;
      } else {
        out = i.toString(base);
        if (!i && !token.precision) {
          out = "";
        } else if (token.precision) {
          out = zeroPad(out, token.precision, token.padRight);
        }
        if (token.sign) {
          out = token.sign + out;
        }
      }
      if (base === 16) {
        if (token.alternate) {
          out = "0x" + out;
        }
        out = token.specifier === uppercase.call(token.specifier) ? uppercase.call(out) : lowercase.call(out);
      }
      if (base === 8) {
        if (token.alternate && out.charAt(0) !== "0") {
          out = "0" + out;
        }
      }
      return out;
    }
    module.exports = formatInteger;
  }
});

// node_modules/@stdlib/string/base/format-interpolate/lib/is_string.js
var require_is_string = __commonJS({
  "node_modules/@stdlib/string/base/format-interpolate/lib/is_string.js"(exports, module) {
    "use strict";
    function isString(value) {
      return typeof value === "string";
    }
    module.exports = isString;
  }
});

// node_modules/@stdlib/string/base/format-interpolate/lib/format_double.js
var require_format_double = __commonJS({
  "node_modules/@stdlib/string/base/format-interpolate/lib/format_double.js"(exports, module) {
    "use strict";
    var isNumber = require_is_number();
    var abs = Math.abs;
    var lowercase = String.prototype.toLowerCase;
    var uppercase = String.prototype.toUpperCase;
    var replace = String.prototype.replace;
    var RE_EXP_POS_DIGITS = /e\+(\d)$/;
    var RE_EXP_NEG_DIGITS = /e-(\d)$/;
    var RE_ONLY_DIGITS = /^(\d+)$/;
    var RE_DIGITS_BEFORE_EXP = /^(\d+)e/;
    var RE_TRAILING_PERIOD_ZERO = /\.0$/;
    var RE_PERIOD_ZERO_EXP = /\.0*e/;
    var RE_ZERO_BEFORE_EXP = /(\..*[^0])0*e/;
    function formatDouble(token) {
      var digits;
      var out;
      var f = parseFloat(token.arg);
      if (!isFinite(f)) {
        if (!isNumber(token.arg)) {
          throw new Error("invalid floating-point number. Value: " + out);
        }
        f = token.arg;
      }
      switch (token.specifier) {
        case "e":
        case "E":
          out = f.toExponential(token.precision);
          break;
        case "f":
        case "F":
          out = f.toFixed(token.precision);
          break;
        case "g":
        case "G":
          if (abs(f) < 1e-4) {
            digits = token.precision;
            if (digits > 0) {
              digits -= 1;
            }
            out = f.toExponential(digits);
          } else {
            out = f.toPrecision(token.precision);
          }
          if (!token.alternate) {
            out = replace.call(out, RE_ZERO_BEFORE_EXP, "$1e");
            out = replace.call(out, RE_PERIOD_ZERO_EXP, "e");
            out = replace.call(out, RE_TRAILING_PERIOD_ZERO, "");
          }
          break;
        default:
          throw new Error("invalid double notation. Value: " + token.specifier);
      }
      out = replace.call(out, RE_EXP_POS_DIGITS, "e+0$1");
      out = replace.call(out, RE_EXP_NEG_DIGITS, "e-0$1");
      if (token.alternate) {
        out = replace.call(out, RE_ONLY_DIGITS, "$1.");
        out = replace.call(out, RE_DIGITS_BEFORE_EXP, "$1.e");
      }
      if (f >= 0 && token.sign) {
        out = token.sign + out;
      }
      out = token.specifier === uppercase.call(token.specifier) ? uppercase.call(out) : lowercase.call(out);
      return out;
    }
    module.exports = formatDouble;
  }
});

// node_modules/@stdlib/string/base/format-interpolate/lib/space_pad.js
var require_space_pad = __commonJS({
  "node_modules/@stdlib/string/base/format-interpolate/lib/space_pad.js"(exports, module) {
    "use strict";
    function spaces(n) {
      var out = "";
      var i;
      for (i = 0; i < n; i++) {
        out += " ";
      }
      return out;
    }
    function spacePad(str, width, right) {
      var pad = width - str.length;
      if (pad < 0) {
        return str;
      }
      str = right ? str + spaces(pad) : spaces(pad) + str;
      return str;
    }
    module.exports = spacePad;
  }
});

// node_modules/@stdlib/string/base/format-interpolate/lib/main.js
var require_main = __commonJS({
  "node_modules/@stdlib/string/base/format-interpolate/lib/main.js"(exports, module) {
    "use strict";
    var formatInteger = require_format_integer();
    var isString = require_is_string();
    var formatDouble = require_format_double();
    var spacePad = require_space_pad();
    var zeroPad = require_zero_pad();
    var fromCharCode = String.fromCharCode;
    var isArray = Array.isArray;
    function isnan(value) {
      return value !== value;
    }
    function initialize(token) {
      var out = {};
      out.specifier = token.specifier;
      out.precision = token.precision === void 0 ? 1 : token.precision;
      out.width = token.width;
      out.flags = token.flags || "";
      out.mapping = token.mapping;
      return out;
    }
    function formatInterpolate(tokens) {
      var hasPeriod;
      var flags;
      var token;
      var flag;
      var num;
      var out;
      var pos;
      var i;
      var j;
      if (!isArray(tokens)) {
        throw new TypeError("invalid argument. First argument must be an array. Value: `" + tokens + "`.");
      }
      out = "";
      pos = 1;
      for (i = 0; i < tokens.length; i++) {
        token = tokens[i];
        if (isString(token)) {
          out += token;
        } else {
          hasPeriod = token.precision !== void 0;
          token = initialize(token);
          if (!token.specifier) {
            throw new TypeError("invalid argument. Token is missing `specifier` property. Index: `" + i + "`. Value: `" + token + "`.");
          }
          if (token.mapping) {
            pos = token.mapping;
          }
          flags = token.flags;
          for (j = 0; j < flags.length; j++) {
            flag = flags.charAt(j);
            switch (flag) {
              case " ":
                token.sign = " ";
                break;
              case "+":
                token.sign = "+";
                break;
              case "-":
                token.padRight = true;
                token.padZeros = false;
                break;
              case "0":
                token.padZeros = flags.indexOf("-") < 0;
                break;
              case "#":
                token.alternate = true;
                break;
              default:
                throw new Error("invalid flag: " + flag);
            }
          }
          if (token.width === "*") {
            token.width = parseInt(arguments[pos], 10);
            pos += 1;
            if (isnan(token.width)) {
              throw new TypeError("the argument for * width at position " + pos + " is not a number. Value: `" + token.width + "`.");
            }
            if (token.width < 0) {
              token.padRight = true;
              token.width = -token.width;
            }
          }
          if (hasPeriod) {
            if (token.precision === "*") {
              token.precision = parseInt(arguments[pos], 10);
              pos += 1;
              if (isnan(token.precision)) {
                throw new TypeError("the argument for * precision at position " + pos + " is not a number. Value: `" + token.precision + "`.");
              }
              if (token.precision < 0) {
                token.precision = 1;
                hasPeriod = false;
              }
            }
          }
          token.arg = arguments[pos];
          switch (token.specifier) {
            case "b":
            case "o":
            case "x":
            case "X":
            case "d":
            case "i":
            case "u":
              if (hasPeriod) {
                token.padZeros = false;
              }
              token.arg = formatInteger(token);
              break;
            case "s":
              token.maxWidth = hasPeriod ? token.precision : -1;
              token.arg = String(token.arg);
              break;
            case "c":
              if (!isnan(token.arg)) {
                num = parseInt(token.arg, 10);
                if (num < 0 || num > 127) {
                  throw new Error("invalid character code. Value: " + token.arg);
                }
                token.arg = isnan(num) ? String(token.arg) : fromCharCode(num);
              }
              break;
            case "e":
            case "E":
            case "f":
            case "F":
            case "g":
            case "G":
              if (!hasPeriod) {
                token.precision = 6;
              }
              token.arg = formatDouble(token);
              break;
            default:
              throw new Error("invalid specifier: " + token.specifier);
          }
          if (token.maxWidth >= 0 && token.arg.length > token.maxWidth) {
            token.arg = token.arg.substring(0, token.maxWidth);
          }
          if (token.padZeros) {
            token.arg = zeroPad(token.arg, token.width || token.precision, token.padRight);
          } else if (token.width) {
            token.arg = spacePad(token.arg, token.width, token.padRight);
          }
          out += token.arg || "";
          pos += 1;
        }
      }
      return out;
    }
    module.exports = formatInterpolate;
  }
});

// node_modules/@stdlib/string/base/format-interpolate/lib/index.js
var require_lib = __commonJS({
  "node_modules/@stdlib/string/base/format-interpolate/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main();
    module.exports = main;
  }
});

// node_modules/@stdlib/string/base/format-tokenize/lib/main.js
var require_main2 = __commonJS({
  "node_modules/@stdlib/string/base/format-tokenize/lib/main.js"(exports, module) {
    "use strict";
    var RE = /%(?:([1-9]\d*)\$)?([0 +\-#]*)(\*|\d+)?(?:(\.)(\*|\d+)?)?[hlL]?([%A-Za-z])/g;
    function parse(match) {
      var token = {
        "mapping": match[1] ? parseInt(match[1], 10) : void 0,
        "flags": match[2],
        "width": match[3],
        "precision": match[5],
        "specifier": match[6]
      };
      if (match[4] === "." && match[5] === void 0) {
        token.precision = "1";
      }
      return token;
    }
    function formatTokenize(str) {
      var content;
      var tokens;
      var match;
      var prev;
      tokens = [];
      prev = 0;
      match = RE.exec(str);
      while (match) {
        content = str.slice(prev, RE.lastIndex - match[0].length);
        if (content.length) {
          tokens.push(content);
        }
        tokens.push(parse(match));
        prev = RE.lastIndex;
        match = RE.exec(str);
      }
      content = str.slice(prev);
      if (content.length) {
        tokens.push(content);
      }
      return tokens;
    }
    module.exports = formatTokenize;
  }
});

// node_modules/@stdlib/string/base/format-tokenize/lib/index.js
var require_lib2 = __commonJS({
  "node_modules/@stdlib/string/base/format-tokenize/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main2();
    module.exports = main;
  }
});

// node_modules/@stdlib/string/format/lib/is_string.js
var require_is_string2 = __commonJS({
  "node_modules/@stdlib/string/format/lib/is_string.js"(exports, module) {
    "use strict";
    function isString(value) {
      return typeof value === "string";
    }
    module.exports = isString;
  }
});

// node_modules/@stdlib/string/format/lib/main.js
var require_main3 = __commonJS({
  "node_modules/@stdlib/string/format/lib/main.js"(exports, module) {
    "use strict";
    var interpolate = require_lib();
    var tokenize = require_lib2();
    var isString = require_is_string2();
    function format(str) {
      var args;
      var i;
      if (!isString(str)) {
        throw new TypeError(format("invalid argument. First argument must be a string. Value: `%s`.", str));
      }
      args = [tokenize(str)];
      for (i = 1; i < arguments.length; i++) {
        args.push(arguments[i]);
      }
      return interpolate.apply(null, args);
    }
    module.exports = format;
  }
});

// node_modules/@stdlib/string/format/lib/index.js
var require_lib3 = __commonJS({
  "node_modules/@stdlib/string/format/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main3();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/define-property/lib/polyfill.js
var require_polyfill = __commonJS({
  "node_modules/@stdlib/utils/define-property/lib/polyfill.js"(exports, module) {
    "use strict";
    var format = require_lib3();
    var objectProtoype = Object.prototype;
    var toStr = objectProtoype.toString;
    var defineGetter = objectProtoype.__defineGetter__;
    var defineSetter = objectProtoype.__defineSetter__;
    var lookupGetter = objectProtoype.__lookupGetter__;
    var lookupSetter = objectProtoype.__lookupSetter__;
    function defineProperty(obj, prop, descriptor) {
      var prototype;
      var hasValue;
      var hasGet;
      var hasSet;
      if (typeof obj !== "object" || obj === null || toStr.call(obj) === "[object Array]") {
        throw new TypeError(format("invalid argument. First argument must be an object. Value: `%s`.", obj));
      }
      if (typeof descriptor !== "object" || descriptor === null || toStr.call(descriptor) === "[object Array]") {
        throw new TypeError(format("invalid argument. Property descriptor must be an object. Value: `%s`.", descriptor));
      }
      hasValue = "value" in descriptor;
      if (hasValue) {
        if (lookupGetter.call(obj, prop) || lookupSetter.call(obj, prop)) {
          prototype = obj.__proto__;
          obj.__proto__ = objectProtoype;
          delete obj[prop];
          obj[prop] = descriptor.value;
          obj.__proto__ = prototype;
        } else {
          obj[prop] = descriptor.value;
        }
      }
      hasGet = "get" in descriptor;
      hasSet = "set" in descriptor;
      if (hasValue && (hasGet || hasSet)) {
        throw new Error("invalid argument. Cannot specify one or more accessors and a value or writable attribute in the property descriptor.");
      }
      if (hasGet && defineGetter) {
        defineGetter.call(obj, prop, descriptor.get);
      }
      if (hasSet && defineSetter) {
        defineSetter.call(obj, prop, descriptor.set);
      }
      return obj;
    }
    module.exports = defineProperty;
  }
});

// node_modules/@stdlib/utils/define-property/lib/index.js
var require_lib4 = __commonJS({
  "node_modules/@stdlib/utils/define-property/lib/index.js"(exports, module) {
    "use strict";
    var hasDefinePropertySupport = require_has_define_property_support();
    var builtin = require_builtin();
    var polyfill = require_polyfill();
    var defineProperty;
    if (hasDefinePropertySupport()) {
      defineProperty = builtin;
    } else {
      defineProperty = polyfill;
    }
    module.exports = defineProperty;
  }
});

// node_modules/@stdlib/utils/define-nonenumerable-read-only-property/lib/main.js
var require_main4 = __commonJS({
  "node_modules/@stdlib/utils/define-nonenumerable-read-only-property/lib/main.js"(exports, module) {
    "use strict";
    var defineProperty = require_lib4();
    function setNonEnumerableReadOnly(obj, prop, value) {
      defineProperty(obj, prop, {
        "configurable": false,
        "enumerable": false,
        "writable": false,
        "value": value
      });
    }
    module.exports = setNonEnumerableReadOnly;
  }
});

// node_modules/@stdlib/utils/define-nonenumerable-read-only-property/lib/index.js
var require_lib5 = __commonJS({
  "node_modules/@stdlib/utils/define-nonenumerable-read-only-property/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main4();
    module.exports = main;
  }
});

// node_modules/@stdlib/math/base/special/floor/lib/main.js
var require_main5 = __commonJS({
  "node_modules/@stdlib/math/base/special/floor/lib/main.js"(exports, module) {
    "use strict";
    var floor = Math.floor;
    module.exports = floor;
  }
});

// node_modules/@stdlib/math/base/special/floor/lib/index.js
var require_lib6 = __commonJS({
  "node_modules/@stdlib/math/base/special/floor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main5();
    module.exports = main;
  }
});

// node_modules/@stdlib/math/base/assert/is-integer/lib/main.js
var require_main6 = __commonJS({
  "node_modules/@stdlib/math/base/assert/is-integer/lib/main.js"(exports, module) {
    "use strict";
    var floor = require_lib6();
    function isInteger(x) {
      return floor(x) === x;
    }
    module.exports = isInteger;
  }
});

// node_modules/@stdlib/math/base/assert/is-integer/lib/index.js
var require_lib7 = __commonJS({
  "node_modules/@stdlib/math/base/assert/is-integer/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main6();
    module.exports = main;
  }
});

// node_modules/@stdlib/constants/array/max-array-length/lib/index.js
var require_lib8 = __commonJS({
  "node_modules/@stdlib/constants/array/max-array-length/lib/index.js"(exports, module) {
    "use strict";
    var MAX_ARRAY_LENGTH = 4294967295 >>> 0;
    module.exports = MAX_ARRAY_LENGTH;
  }
});

// node_modules/@stdlib/assert/is-array-like-object/lib/main.js
var require_main7 = __commonJS({
  "node_modules/@stdlib/assert/is-array-like-object/lib/main.js"(exports, module) {
    "use strict";
    var isInteger = require_lib7();
    var MAX_LENGTH = require_lib8();
    function isArrayLikeObject(value) {
      return typeof value === "object" && value !== null && typeof value.length === "number" && isInteger(value.length) && value.length >= 0 && value.length <= MAX_LENGTH;
    }
    module.exports = isArrayLikeObject;
  }
});

// node_modules/@stdlib/assert/is-array-like-object/lib/index.js
var require_lib9 = __commonJS({
  "node_modules/@stdlib/assert/is-array-like-object/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main7();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-boolean/lib/primitive.js
var require_primitive = __commonJS({
  "node_modules/@stdlib/assert/is-boolean/lib/primitive.js"(exports, module) {
    "use strict";
    function isBoolean(value) {
      return typeof value === "boolean";
    }
    module.exports = isBoolean;
  }
});

// node_modules/@stdlib/assert/has-symbol-support/lib/main.js
var require_main8 = __commonJS({
  "node_modules/@stdlib/assert/has-symbol-support/lib/main.js"(exports, module) {
    "use strict";
    function hasSymbolSupport() {
      return typeof Symbol === "function" && typeof /* @__PURE__ */ Symbol("foo") === "symbol";
    }
    module.exports = hasSymbolSupport;
  }
});

// node_modules/@stdlib/assert/has-symbol-support/lib/index.js
var require_lib10 = __commonJS({
  "node_modules/@stdlib/assert/has-symbol-support/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main8();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-tostringtag-support/lib/main.js
var require_main9 = __commonJS({
  "node_modules/@stdlib/assert/has-tostringtag-support/lib/main.js"(exports, module) {
    "use strict";
    var hasSymbols = require_lib10();
    var FLG = hasSymbols();
    function hasToStringTagSupport() {
      return FLG && typeof Symbol.toStringTag === "symbol";
    }
    module.exports = hasToStringTagSupport;
  }
});

// node_modules/@stdlib/assert/has-tostringtag-support/lib/index.js
var require_lib11 = __commonJS({
  "node_modules/@stdlib/assert/has-tostringtag-support/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main9();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/native-class/lib/tostring.js
var require_tostring = __commonJS({
  "node_modules/@stdlib/utils/native-class/lib/tostring.js"(exports, module) {
    "use strict";
    var toStr = Object.prototype.toString;
    module.exports = toStr;
  }
});

// node_modules/@stdlib/utils/native-class/lib/main.js
var require_main10 = __commonJS({
  "node_modules/@stdlib/utils/native-class/lib/main.js"(exports, module) {
    "use strict";
    var toStr = require_tostring();
    function nativeClass(v) {
      return toStr.call(v);
    }
    module.exports = nativeClass;
  }
});

// node_modules/@stdlib/assert/has-own-property/lib/main.js
var require_main11 = __commonJS({
  "node_modules/@stdlib/assert/has-own-property/lib/main.js"(exports, module) {
    "use strict";
    var has = Object.prototype.hasOwnProperty;
    function hasOwnProp(value, property) {
      if (value === void 0 || value === null) {
        return false;
      }
      return has.call(value, property);
    }
    module.exports = hasOwnProp;
  }
});

// node_modules/@stdlib/assert/has-own-property/lib/index.js
var require_lib12 = __commonJS({
  "node_modules/@stdlib/assert/has-own-property/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main11();
    module.exports = main;
  }
});

// node_modules/@stdlib/symbol/ctor/lib/main.js
var require_main12 = __commonJS({
  "node_modules/@stdlib/symbol/ctor/lib/main.js"(exports, module) {
    "use strict";
    var Sym = typeof Symbol === "function" ? Symbol : void 0;
    module.exports = Sym;
  }
});

// node_modules/@stdlib/symbol/ctor/lib/index.js
var require_lib13 = __commonJS({
  "node_modules/@stdlib/symbol/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main12();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/native-class/lib/tostringtag.js
var require_tostringtag = __commonJS({
  "node_modules/@stdlib/utils/native-class/lib/tostringtag.js"(exports, module) {
    "use strict";
    var Symbol2 = require_lib13();
    var toStrTag = typeof Symbol2 === "function" ? Symbol2.toStringTag : "";
    module.exports = toStrTag;
  }
});

// node_modules/@stdlib/utils/native-class/lib/polyfill.js
var require_polyfill2 = __commonJS({
  "node_modules/@stdlib/utils/native-class/lib/polyfill.js"(exports, module) {
    "use strict";
    var hasOwnProp = require_lib12();
    var toStringTag = require_tostringtag();
    var toStr = require_tostring();
    function nativeClass(v) {
      var isOwn;
      var tag;
      var out;
      if (v === null || v === void 0) {
        return toStr.call(v);
      }
      tag = v[toStringTag];
      isOwn = hasOwnProp(v, toStringTag);
      try {
        v[toStringTag] = void 0;
      } catch (err) {
        return toStr.call(v);
      }
      out = toStr.call(v);
      if (isOwn) {
        v[toStringTag] = tag;
      } else {
        delete v[toStringTag];
      }
      return out;
    }
    module.exports = nativeClass;
  }
});

// node_modules/@stdlib/utils/native-class/lib/index.js
var require_lib14 = __commonJS({
  "node_modules/@stdlib/utils/native-class/lib/index.js"(exports, module) {
    "use strict";
    var hasToStringTag = require_lib11();
    var builtin = require_main10();
    var polyfill = require_polyfill2();
    var main;
    if (hasToStringTag()) {
      main = polyfill;
    } else {
      main = builtin;
    }
    module.exports = main;
  }
});

// node_modules/@stdlib/boolean/ctor/lib/main.js
var require_main13 = __commonJS({
  "node_modules/@stdlib/boolean/ctor/lib/main.js"(exports, module) {
    "use strict";
    var Bool = Boolean;
    module.exports = Bool;
  }
});

// node_modules/@stdlib/boolean/ctor/lib/index.js
var require_lib15 = __commonJS({
  "node_modules/@stdlib/boolean/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main13();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-boolean/lib/tostring.js
var require_tostring2 = __commonJS({
  "node_modules/@stdlib/assert/is-boolean/lib/tostring.js"(exports, module) {
    "use strict";
    var toString = Boolean.prototype.toString;
    module.exports = toString;
  }
});

// node_modules/@stdlib/assert/is-boolean/lib/try2serialize.js
var require_try2serialize = __commonJS({
  "node_modules/@stdlib/assert/is-boolean/lib/try2serialize.js"(exports, module) {
    "use strict";
    var toString = require_tostring2();
    function test(value) {
      try {
        toString.call(value);
        return true;
      } catch (err) {
        return false;
      }
    }
    module.exports = test;
  }
});

// node_modules/@stdlib/assert/is-boolean/lib/object.js
var require_object = __commonJS({
  "node_modules/@stdlib/assert/is-boolean/lib/object.js"(exports, module) {
    "use strict";
    var hasToStringTag = require_lib11();
    var nativeClass = require_lib14();
    var Boolean2 = require_lib15();
    var test = require_try2serialize();
    var FLG = hasToStringTag();
    function isBoolean(value) {
      if (typeof value === "object") {
        if (value instanceof Boolean2) {
          return true;
        }
        if (FLG) {
          return test(value);
        }
        return nativeClass(value) === "[object Boolean]";
      }
      return false;
    }
    module.exports = isBoolean;
  }
});

// node_modules/@stdlib/assert/is-boolean/lib/main.js
var require_main14 = __commonJS({
  "node_modules/@stdlib/assert/is-boolean/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive();
    var isObject = require_object();
    function isBoolean(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isBoolean;
  }
});

// node_modules/@stdlib/assert/is-boolean/lib/index.js
var require_lib16 = __commonJS({
  "node_modules/@stdlib/assert/is-boolean/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main14();
    var isPrimitive = require_primitive();
    var isObject = require_object();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/global/lib/codegen.js
var require_codegen = __commonJS({
  "node_modules/@stdlib/utils/global/lib/codegen.js"(exports, module) {
    "use strict";
    function getGlobal() {
      return new Function("return this;")();
    }
    module.exports = getGlobal;
  }
});

// node_modules/@stdlib/utils/global/lib/self.js
var require_self = __commonJS({
  "node_modules/@stdlib/utils/global/lib/self.js"(exports, module) {
    "use strict";
    var obj = typeof self === "object" ? self : null;
    module.exports = obj;
  }
});

// node_modules/@stdlib/utils/global/lib/window.js
var require_window = __commonJS({
  "node_modules/@stdlib/utils/global/lib/window.js"(exports, module) {
    "use strict";
    var obj = typeof window === "object" ? window : null;
    module.exports = obj;
  }
});

// node_modules/@stdlib/utils/global/lib/global_this.js
var require_global_this = __commonJS({
  "node_modules/@stdlib/utils/global/lib/global_this.js"(exports, module) {
    "use strict";
    var obj = typeof globalThis === "object" ? globalThis : null;
    module.exports = obj;
  }
});

// node_modules/@stdlib/utils/global/lib/browser.js
var require_browser = __commonJS({
  "node_modules/@stdlib/utils/global/lib/browser.js"(exports, module) {
    "use strict";
    var isBoolean = require_lib16().isPrimitive;
    var format = require_lib3();
    var getThis = require_codegen();
    var Self = require_self();
    var Win = require_window();
    var GlobalThis = require_global_this();
    function getGlobal(codegen) {
      if (arguments.length) {
        if (!isBoolean(codegen)) {
          throw new TypeError(format("invalid argument. Must provide a boolean. Value: `%s`.", codegen));
        }
        if (codegen) {
          return getThis();
        }
      }
      if (GlobalThis) {
        return GlobalThis;
      }
      if (Self) {
        return Self;
      }
      if (Win) {
        return Win;
      }
      throw new Error("unexpected error. Unable to resolve global object.");
    }
    module.exports = getGlobal;
  }
});

// node_modules/@stdlib/assert/has-bigint-support/lib/main.js
var require_main15 = __commonJS({
  "node_modules/@stdlib/assert/has-bigint-support/lib/main.js"(exports, module) {
    "use strict";
    var getGlobal = require_browser();
    var Global = getGlobal();
    function hasBigIntSupport() {
      return typeof Global.BigInt === "function" && typeof BigInt === "function" && // eslint-disable-line stdlib/require-globals
      typeof Global.BigInt("1") === "bigint" && typeof BigInt("1") === "bigint";
    }
    module.exports = hasBigIntSupport;
  }
});

// node_modules/@stdlib/assert/has-bigint-support/lib/index.js
var require_lib17 = __commonJS({
  "node_modules/@stdlib/assert/has-bigint-support/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main15();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/define-nonenumerable-read-only-accessor/lib/main.js
var require_main16 = __commonJS({
  "node_modules/@stdlib/utils/define-nonenumerable-read-only-accessor/lib/main.js"(exports, module) {
    "use strict";
    var defineProperty = require_lib4();
    function setNonEnumerableReadOnlyAccessor(obj, prop, getter) {
      defineProperty(obj, prop, {
        "configurable": false,
        "enumerable": false,
        "get": getter
      });
    }
    module.exports = setNonEnumerableReadOnlyAccessor;
  }
});

// node_modules/@stdlib/utils/define-nonenumerable-read-only-accessor/lib/index.js
var require_lib18 = __commonJS({
  "node_modules/@stdlib/utils/define-nonenumerable-read-only-accessor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main16();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/bytes-per-element/lib/bytes_per_element.json
var require_bytes_per_element = __commonJS({
  "node_modules/@stdlib/ndarray/base/bytes-per-element/lib/bytes_per_element.json"(exports, module) {
    module.exports = {
      binary: 1,
      bool: 1,
      complex64: 8,
      complex128: 16,
      float16: 2,
      bfloat16: 2,
      float32: 4,
      float64: 8,
      float128: 16,
      generic: null,
      int8: 1,
      int16: 2,
      int32: 4,
      int64: 8,
      int128: 16,
      int256: 32,
      uint8: 1,
      uint8c: 1,
      uint16: 2,
      uint32: 4,
      uint64: 8,
      uint128: 16,
      uint256: 32
    };
  }
});

// node_modules/@stdlib/ndarray/base/bytes-per-element/lib/main.js
var require_main17 = __commonJS({
  "node_modules/@stdlib/ndarray/base/bytes-per-element/lib/main.js"(exports, module) {
    "use strict";
    var BYTES_PER_ELEMENT = require_bytes_per_element();
    function bytesPerElement(dtype) {
      return BYTES_PER_ELEMENT[dtype] || null;
    }
    module.exports = bytesPerElement;
  }
});

// node_modules/@stdlib/ndarray/base/bytes-per-element/lib/index.js
var require_lib19 = __commonJS({
  "node_modules/@stdlib/ndarray/base/bytes-per-element/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main17();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/iteration-order/lib/main.js
var require_main18 = __commonJS({
  "node_modules/@stdlib/ndarray/base/iteration-order/lib/main.js"(exports, module) {
    "use strict";
    function iterationOrder(strides) {
      var cnt;
      var i;
      cnt = 0;
      for (i = 0; i < strides.length; i++) {
        if (strides[i] < 0) {
          cnt += 1;
        }
      }
      if (cnt === 0) {
        return 1 | 0;
      }
      if (cnt === strides.length) {
        return -1 | 0;
      }
      return 0 | 0;
    }
    module.exports = iterationOrder;
  }
});

// node_modules/@stdlib/ndarray/base/iteration-order/lib/index.js
var require_lib20 = __commonJS({
  "node_modules/@stdlib/ndarray/base/iteration-order/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main18();
    module.exports = main;
  }
});

// node_modules/@stdlib/math/base/special/abs/lib/main.js
var require_main19 = __commonJS({
  "node_modules/@stdlib/math/base/special/abs/lib/main.js"(exports, module) {
    "use strict";
    function abs(x) {
      return Math.abs(x);
    }
    module.exports = abs;
  }
});

// node_modules/@stdlib/math/base/special/abs/lib/index.js
var require_lib21 = __commonJS({
  "node_modules/@stdlib/math/base/special/abs/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main19();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/strides2order/lib/main.js
var require_main20 = __commonJS({
  "node_modules/@stdlib/ndarray/base/strides2order/lib/main.js"(exports, module) {
    "use strict";
    var abs = require_lib21();
    function strides2order(strides) {
      var column;
      var ndims;
      var row;
      var s1;
      var s2;
      var i;
      ndims = strides.length;
      if (ndims === 0) {
        return 0 | 0;
      }
      column = true;
      row = true;
      s1 = abs(strides[0]);
      for (i = 1; i < ndims; i++) {
        s2 = abs(strides[i]);
        if (column && s2 < s1) {
          column = false;
        } else if (row && s2 > s1) {
          row = false;
        }
        if (row || column) {
          s1 = s2;
        } else {
          return 0 | 0;
        }
      }
      if (row && column) {
        return 3 | 0;
      }
      if (row) {
        return 1 | 0;
      }
      return 2 | 0;
    }
    module.exports = strides2order;
  }
});

// node_modules/@stdlib/ndarray/base/strides2order/lib/index.js
var require_lib22 = __commonJS({
  "node_modules/@stdlib/ndarray/base/strides2order/lib/index.js"(exports, module) {
    "use strict";
    var strides2order = require_main20();
    module.exports = strides2order;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/is_column_major_contiguous.js
var require_is_column_major_contiguous = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/is_column_major_contiguous.js"(exports, module) {
    "use strict";
    function isColumnMajorContiguous(order, contiguous) {
      return contiguous && (order === 2 || order === 3);
    }
    module.exports = isColumnMajorContiguous;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/is_row_major_contiguous.js
var require_is_row_major_contiguous = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/is_row_major_contiguous.js"(exports, module) {
    "use strict";
    function isRowMajorContiguous(order, contiguous) {
      return contiguous && (order === 1 || order === 3);
    }
    module.exports = isRowMajorContiguous;
  }
});

// node_modules/@stdlib/ndarray/base/minmax-view-buffer-index/lib/main.js
var require_main21 = __commonJS({
  "node_modules/@stdlib/ndarray/base/minmax-view-buffer-index/lib/main.js"(exports, module) {
    "use strict";
    function minmaxViewBufferIndex(shape, strides, offset) {
      var ndims;
      var min;
      var max;
      var s;
      var i;
      ndims = shape.length;
      min = offset;
      max = offset;
      for (i = 0; i < ndims; i++) {
        if (shape[i] === 0) {
          return [offset, offset];
        }
        s = strides[i];
        if (s > 0) {
          max += s * (shape[i] - 1);
        } else if (s < 0) {
          min += s * (shape[i] - 1);
        }
      }
      return [min, max];
    }
    module.exports = minmaxViewBufferIndex;
  }
});

// node_modules/@stdlib/ndarray/base/minmax-view-buffer-index/lib/assign.js
var require_assign = __commonJS({
  "node_modules/@stdlib/ndarray/base/minmax-view-buffer-index/lib/assign.js"(exports, module) {
    "use strict";
    function minmaxViewBufferIndex(shape, strides, offset, out) {
      var ndims;
      var min;
      var max;
      var s;
      var i;
      ndims = shape.length;
      min = offset;
      max = offset;
      for (i = 0; i < ndims; i++) {
        if (shape[i] === 0) {
          out[0] = offset;
          out[1] = offset;
          return out;
        }
        s = strides[i];
        if (s > 0) {
          max += s * (shape[i] - 1);
        } else if (s < 0) {
          min += s * (shape[i] - 1);
        }
      }
      out[0] = min;
      out[1] = max;
      return out;
    }
    module.exports = minmaxViewBufferIndex;
  }
});

// node_modules/@stdlib/ndarray/base/minmax-view-buffer-index/lib/index.js
var require_lib23 = __commonJS({
  "node_modules/@stdlib/ndarray/base/minmax-view-buffer-index/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main21();
    var assign = require_assign();
    setReadOnly(main, "assign", assign);
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/is_contiguous.js
var require_is_contiguous = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/is_contiguous.js"(exports, module) {
    "use strict";
    var minmaxViewBufferIndex = require_lib23();
    function isContiguous(len, shape, strides, offset, iterationOrder) {
      var buf;
      if (len === 0 || iterationOrder === 0) {
        return false;
      }
      buf = minmaxViewBufferIndex(shape, strides, offset);
      return len === buf[1] - buf[0] + 1;
    }
    module.exports = isContiguous;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/copy_flags.js
var require_copy_flags = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/copy_flags.js"(exports, module) {
    "use strict";
    function copyFlags(flags) {
      return {
        "ROW_MAJOR_CONTIGUOUS": flags.ROW_MAJOR_CONTIGUOUS,
        "COLUMN_MAJOR_CONTIGUOUS": flags.COLUMN_MAJOR_CONTIGUOUS,
        "READONLY": flags.READONLY
      };
    }
    module.exports = copyFlags;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/iget.js
var require_iget = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/iget.js"(exports, module) {
    "use strict";
    function iget(idx) {
      var strides;
      var shape;
      var ndims;
      var ind;
      var s;
      var i;
      ndims = this._ndims;
      if (ndims === 0) {
        if (this._accessors) {
          return this._buffer.get(this._offset);
        }
        return this._buffer[this._offset];
      }
      if (this._flags.ROW_MAJOR_CONTIGUOUS || this._flags.COLUMN_MAJOR_CONTIGUOUS) {
        if (this._iterationOrder === 1) {
          if (this._accessors) {
            return this._buffer.get(this._offset + idx);
          }
          return this._buffer[this._offset + idx];
        }
        if (this._iterationOrder === -1) {
          if (this._accessors) {
            return this._buffer.get(this.offset - idx);
          }
          return this._buffer[this._offset - idx];
        }
      }
      shape = this._shape;
      strides = this._strides;
      ind = this._offset;
      if (this._order === "column-major") {
        for (i = 0; i < ndims; i++) {
          s = idx % shape[i];
          idx -= s;
          idx /= shape[i];
          ind += s * strides[i];
        }
        if (this._accessors) {
          return this._buffer.get(ind);
        }
        return this._buffer[ind];
      }
      for (i = ndims - 1; i >= 0; i--) {
        s = idx % shape[i];
        idx -= s;
        idx /= shape[i];
        ind += s * strides[i];
      }
      if (this._accessors) {
        return this._buffer.get(ind);
      }
      return this._buffer[ind];
    }
    module.exports = iget;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/iset.js
var require_iset = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/iset.js"(exports, module) {
    "use strict";
    function iset(idx, v) {
      var strides;
      var shape;
      var ndims;
      var ind;
      var s;
      var i;
      ndims = this._ndims;
      if (ndims === 0) {
        if (this._accessors) {
          this._buffer.set(idx, this._offset);
        } else {
          this._buffer[this._offset] = idx;
        }
        return this;
      }
      if (this._flags.ROW_MAJOR_CONTIGUOUS || this._flags.COLUMN_MAJOR_CONTIGUOUS) {
        if (this._iterationOrder === 1) {
          if (this._accessors) {
            this._buffer.set(v, this._offset + idx);
          } else {
            this._buffer[this._offset + idx] = v;
          }
          return this;
        }
        if (this._iterationOrder === -1) {
          if (this._accessors) {
            this._buffer.set(v, this._offset - idx);
          } else {
            this._buffer[this._offset - idx] = v;
          }
          return this;
        }
      }
      shape = this._shape;
      strides = this._strides;
      ind = this._offset;
      if (this._order === "column-major") {
        for (i = 0; i < ndims; i++) {
          s = idx % shape[i];
          idx -= s;
          idx /= shape[i];
          ind += s * strides[i];
        }
        if (this._accessors) {
          this._buffer.set(v, ind);
        } else {
          this._buffer[ind] = v;
        }
        return this;
      }
      for (i = ndims - 1; i >= 0; i--) {
        s = idx % shape[i];
        idx -= s;
        idx /= shape[i];
        ind += s * strides[i];
      }
      if (this._accessors) {
        this._buffer.set(v, ind);
      } else {
        this._buffer[ind] = v;
      }
      return this;
    }
    module.exports = iset;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/set.js
var require_set = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/set.js"(exports, module) {
    "use strict";
    function set() {
      var idx;
      var i;
      idx = this._offset;
      for (i = 0; i < arguments.length - 1; i++) {
        idx += this._strides[i] * arguments[i];
      }
      if (this._accessors) {
        this._buffer.set(arguments[i], idx);
      } else {
        this._buffer[idx] = arguments[i];
      }
      return this;
    }
    module.exports = set;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/get.js
var require_get = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/get.js"(exports, module) {
    "use strict";
    function get() {
      var idx;
      var i;
      idx = this._offset;
      for (i = 0; i < arguments.length; i++) {
        idx += this._strides[i] * arguments[i];
      }
      if (this._accessors) {
        return this._buffer.get(idx);
      }
      return this._buffer[idx];
    }
    module.exports = get;
  }
});

// node_modules/@stdlib/complex/float64/real/lib/main.js
var require_main22 = __commonJS({
  "node_modules/@stdlib/complex/float64/real/lib/main.js"(exports, module) {
    "use strict";
    function real(z) {
      return z.re;
    }
    module.exports = real;
  }
});

// node_modules/@stdlib/complex/float64/real/lib/index.js
var require_lib24 = __commonJS({
  "node_modules/@stdlib/complex/float64/real/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main22();
    module.exports = main;
  }
});

// node_modules/@stdlib/complex/float64/imag/lib/main.js
var require_main23 = __commonJS({
  "node_modules/@stdlib/complex/float64/imag/lib/main.js"(exports, module) {
    "use strict";
    function imag(z) {
      return z.im;
    }
    module.exports = imag;
  }
});

// node_modules/@stdlib/complex/float64/imag/lib/index.js
var require_lib25 = __commonJS({
  "node_modules/@stdlib/complex/float64/imag/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main23();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/tojson.js
var require_tojson = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/tojson.js"(exports, module) {
    "use strict";
    var real = require_lib24();
    var imag = require_lib25();
    function toJSON() {
      var out;
      var len;
      var v;
      var i;
      len = this._length;
      out = {};
      out.type = "ndarray";
      out.dtype = this.dtype;
      out.flags = {
        "READONLY": this._flags.READONLY
      };
      out.order = this._order;
      out.shape = this._shape.slice();
      out.strides = this._strides.slice();
      for (i = 0; i < len; i++) {
        if (out.strides[i] < 0) {
          out.strides[i] *= -1;
        }
      }
      out.data = [];
      if (out.dtype === "complex64" || out.dtype === "complex128") {
        for (i = 0; i < len; i++) {
          v = this.iget(i);
          out.data.push(real(v), imag(v));
        }
      } else {
        for (i = 0; i < len; i++) {
          out.data.push(this.iget(i));
        }
      }
      return out;
    }
    module.exports = toJSON;
  }
});

// node_modules/@stdlib/assert/is-string/lib/primitive.js
var require_primitive2 = __commonJS({
  "node_modules/@stdlib/assert/is-string/lib/primitive.js"(exports, module) {
    "use strict";
    function isString(value) {
      return typeof value === "string";
    }
    module.exports = isString;
  }
});

// node_modules/@stdlib/assert/is-string/lib/valueof.js
var require_valueof = __commonJS({
  "node_modules/@stdlib/assert/is-string/lib/valueof.js"(exports, module) {
    "use strict";
    var valueOf = String.prototype.valueOf;
    module.exports = valueOf;
  }
});

// node_modules/@stdlib/assert/is-string/lib/try2valueof.js
var require_try2valueof = __commonJS({
  "node_modules/@stdlib/assert/is-string/lib/try2valueof.js"(exports, module) {
    "use strict";
    var valueOf = require_valueof();
    function test(value) {
      try {
        valueOf.call(value);
        return true;
      } catch (err) {
        return false;
      }
    }
    module.exports = test;
  }
});

// node_modules/@stdlib/assert/is-string/lib/object.js
var require_object2 = __commonJS({
  "node_modules/@stdlib/assert/is-string/lib/object.js"(exports, module) {
    "use strict";
    var hasToStringTag = require_lib11();
    var nativeClass = require_lib14();
    var test = require_try2valueof();
    var FLG = hasToStringTag();
    function isString(value) {
      if (typeof value === "object") {
        if (value instanceof String) {
          return true;
        }
        if (FLG) {
          return test(value);
        }
        return nativeClass(value) === "[object String]";
      }
      return false;
    }
    module.exports = isString;
  }
});

// node_modules/@stdlib/assert/is-string/lib/main.js
var require_main24 = __commonJS({
  "node_modules/@stdlib/assert/is-string/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive2();
    var isObject = require_object2();
    function isString(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isString;
  }
});

// node_modules/@stdlib/assert/is-string/lib/index.js
var require_lib26 = __commonJS({
  "node_modules/@stdlib/assert/is-string/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main24();
    var isPrimitive = require_primitive2();
    var isObject = require_object2();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/escape-regexp-string/lib/main.js
var require_main25 = __commonJS({
  "node_modules/@stdlib/utils/escape-regexp-string/lib/main.js"(exports, module) {
    "use strict";
    var isString = require_lib26().isPrimitive;
    var format = require_lib3();
    var RE_CHARS = /[-\/\\^$*+?.()|[\]{}]/g;
    function rescape(str) {
      var len;
      var s;
      var i;
      if (!isString(str)) {
        throw new TypeError(format("invalid argument. Must provide a regular expression string. Value: `%s`.", str));
      }
      if (str[0] === "/") {
        len = str.length;
        for (i = len - 1; i >= 0; i--) {
          if (str[i] === "/") {
            break;
          }
        }
      }
      if (i === void 0 || i <= 0) {
        return str.replace(RE_CHARS, "\\$&");
      }
      s = str.substring(1, i);
      s = s.replace(RE_CHARS, "\\$&");
      str = str[0] + s + str.substring(i);
      return str;
    }
    module.exports = rescape;
  }
});

// node_modules/@stdlib/utils/escape-regexp-string/lib/index.js
var require_lib27 = __commonJS({
  "node_modules/@stdlib/utils/escape-regexp-string/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main25();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/type-of/lib/fixtures/re.js
var require_re = __commonJS({
  "node_modules/@stdlib/utils/type-of/lib/fixtures/re.js"(exports, module) {
    "use strict";
    var RE = /./;
    module.exports = RE;
  }
});

// node_modules/@stdlib/utils/type-of/lib/fixtures/nodelist.js
var require_nodelist = __commonJS({
  "node_modules/@stdlib/utils/type-of/lib/fixtures/nodelist.js"(exports, module) {
    "use strict";
    var getGlobal = require_browser();
    var root = getGlobal();
    var nodeList = root.document && root.document.childNodes;
    module.exports = nodeList;
  }
});

// node_modules/@stdlib/utils/type-of/lib/fixtures/typedarray.js
var require_typedarray = __commonJS({
  "node_modules/@stdlib/utils/type-of/lib/fixtures/typedarray.js"(exports, module) {
    "use strict";
    var typedarray = Int8Array;
    module.exports = typedarray;
  }
});

// node_modules/@stdlib/utils/type-of/lib/check.js
var require_check = __commonJS({
  "node_modules/@stdlib/utils/type-of/lib/check.js"(exports, module) {
    "use strict";
    var RE = require_re();
    var nodeList = require_nodelist();
    var typedarray = require_typedarray();
    function check() {
      if (
        // Chrome 1-12 returns 'function' for regular expression instances (see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof):
        typeof RE === "function" || // Safari 8 returns 'object' for typed array and weak map constructors (underscore #1929):
        typeof typedarray === "object" || // PhantomJS 1.9 returns 'function' for `NodeList` instances (underscore #2236):
        typeof nodeList === "function"
      ) {
        return true;
      }
      return false;
    }
    module.exports = check;
  }
});

// node_modules/@stdlib/regexp/function-name/lib/main.js
var require_main26 = __commonJS({
  "node_modules/@stdlib/regexp/function-name/lib/main.js"(exports, module) {
    "use strict";
    function reFunctionName() {
      return /^\s*function\s*([^(]*)/i;
    }
    module.exports = reFunctionName;
  }
});

// node_modules/@stdlib/regexp/function-name/lib/regexp.js
var require_regexp = __commonJS({
  "node_modules/@stdlib/regexp/function-name/lib/regexp.js"(exports, module) {
    "use strict";
    var reFunctionName = require_main26();
    var RE_FUNCTION_NAME = reFunctionName();
    module.exports = RE_FUNCTION_NAME;
  }
});

// node_modules/@stdlib/regexp/function-name/lib/index.js
var require_lib28 = __commonJS({
  "node_modules/@stdlib/regexp/function-name/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main26();
    var REGEXP = require_regexp();
    setReadOnly(main, "REGEXP", REGEXP);
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-array/lib/main.js
var require_main27 = __commonJS({
  "node_modules/@stdlib/assert/is-array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var f;
    function isArray(value) {
      return nativeClass(value) === "[object Array]";
    }
    if (Array.isArray) {
      f = Array.isArray;
    } else {
      f = isArray;
    }
    module.exports = f;
  }
});

// node_modules/@stdlib/assert/is-array/lib/index.js
var require_lib29 = __commonJS({
  "node_modules/@stdlib/assert/is-array/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main27();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/tools/array-function/lib/main.js
var require_main28 = __commonJS({
  "node_modules/@stdlib/assert/tools/array-function/lib/main.js"(exports, module) {
    "use strict";
    var isArray = require_lib29();
    var format = require_lib3();
    function arrayfcn(predicate) {
      if (typeof predicate !== "function") {
        throw new TypeError(format("invalid argument. Must provide a function. Value: `%s`.", predicate));
      }
      return every;
      function every(value) {
        var len;
        var i;
        if (!isArray(value)) {
          return false;
        }
        len = value.length;
        if (len === 0) {
          return false;
        }
        for (i = 0; i < len; i++) {
          if (predicate(value[i]) === false) {
            return false;
          }
        }
        return true;
      }
    }
    module.exports = arrayfcn;
  }
});

// node_modules/@stdlib/assert/tools/array-function/lib/index.js
var require_lib30 = __commonJS({
  "node_modules/@stdlib/assert/tools/array-function/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main28();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-object-like/lib/main.js
var require_main29 = __commonJS({
  "node_modules/@stdlib/assert/is-object-like/lib/main.js"(exports, module) {
    "use strict";
    function isObjectLike(value) {
      return value !== null && typeof value === "object";
    }
    module.exports = isObjectLike;
  }
});

// node_modules/@stdlib/assert/is-object-like/lib/index.js
var require_lib31 = __commonJS({
  "node_modules/@stdlib/assert/is-object-like/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var arrayfun = require_lib30();
    var main = require_main29();
    var isObjectLikeArray = arrayfun(main);
    setReadOnly(main, "isObjectLikeArray", isObjectLikeArray);
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-buffer/lib/main.js
var require_main30 = __commonJS({
  "node_modules/@stdlib/assert/is-buffer/lib/main.js"(exports, module) {
    "use strict";
    var isObjectLike = require_lib31();
    function isBuffer(value) {
      return isObjectLike(value) && // eslint-disable-next-line no-underscore-dangle
      (value._isBuffer || // for envs missing Object.prototype.constructor (e.g., Safari 5-7)
      value.constructor && // WARNING: `typeof` is not a foolproof check, as certain envs consider RegExp and NodeList instances to be functions
      typeof value.constructor.isBuffer === "function" && value.constructor.isBuffer(value));
    }
    module.exports = isBuffer;
  }
});

// node_modules/@stdlib/assert/is-buffer/lib/index.js
var require_lib32 = __commonJS({
  "node_modules/@stdlib/assert/is-buffer/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main30();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/constructor-name/lib/main.js
var require_main31 = __commonJS({
  "node_modules/@stdlib/utils/constructor-name/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var RE = require_lib28().REGEXP;
    var isBuffer = require_lib32();
    function constructorName(v) {
      var match;
      var name;
      var ctor;
      name = nativeClass(v).slice(8, -1);
      if ((name === "Object" || name === "Error") && v.constructor) {
        ctor = v.constructor;
        if (typeof ctor.name === "string") {
          return ctor.name;
        }
        match = RE.exec(ctor.toString());
        if (match) {
          return match[1];
        }
      }
      if (isBuffer(v)) {
        return "Buffer";
      }
      return name;
    }
    module.exports = constructorName;
  }
});

// node_modules/@stdlib/utils/constructor-name/lib/index.js
var require_lib33 = __commonJS({
  "node_modules/@stdlib/utils/constructor-name/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main31();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/type-of/lib/main.js
var require_main32 = __commonJS({
  "node_modules/@stdlib/utils/type-of/lib/main.js"(exports, module) {
    "use strict";
    var ctorName = require_lib33();
    function typeOf(v) {
      var type;
      if (v === null) {
        return "null";
      }
      type = typeof v;
      if (type === "object") {
        return ctorName(v).toLowerCase();
      }
      return type;
    }
    module.exports = typeOf;
  }
});

// node_modules/@stdlib/utils/type-of/lib/polyfill.js
var require_polyfill3 = __commonJS({
  "node_modules/@stdlib/utils/type-of/lib/polyfill.js"(exports, module) {
    "use strict";
    var ctorName = require_lib33();
    function typeOf(v) {
      return ctorName(v).toLowerCase();
    }
    module.exports = typeOf;
  }
});

// node_modules/@stdlib/utils/type-of/lib/index.js
var require_lib34 = __commonJS({
  "node_modules/@stdlib/utils/type-of/lib/index.js"(exports, module) {
    "use strict";
    var usePolyfill = require_check();
    var builtin = require_main32();
    var polyfill = require_polyfill3();
    var main = usePolyfill() ? polyfill : builtin;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-function/lib/main.js
var require_main33 = __commonJS({
  "node_modules/@stdlib/assert/is-function/lib/main.js"(exports, module) {
    "use strict";
    var typeOf = require_lib34();
    function isFunction(value) {
      return typeOf(value) === "function";
    }
    module.exports = isFunction;
  }
});

// node_modules/@stdlib/assert/is-function/lib/index.js
var require_lib35 = __commonJS({
  "node_modules/@stdlib/assert/is-function/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main33();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-regexp/lib/exec.js
var require_exec = __commonJS({
  "node_modules/@stdlib/assert/is-regexp/lib/exec.js"(exports, module) {
    "use strict";
    var exec = RegExp.prototype.exec;
    module.exports = exec;
  }
});

// node_modules/@stdlib/assert/is-regexp/lib/try2exec.js
var require_try2exec = __commonJS({
  "node_modules/@stdlib/assert/is-regexp/lib/try2exec.js"(exports, module) {
    "use strict";
    var exec = require_exec();
    function test(value) {
      try {
        exec.call(value);
        return true;
      } catch (err) {
        return false;
      }
    }
    module.exports = test;
  }
});

// node_modules/@stdlib/assert/is-regexp/lib/main.js
var require_main34 = __commonJS({
  "node_modules/@stdlib/assert/is-regexp/lib/main.js"(exports, module) {
    "use strict";
    var hasToStringTag = require_lib11();
    var nativeClass = require_lib14();
    var test = require_try2exec();
    var FLG = hasToStringTag();
    function isRegExp(value) {
      if (typeof value === "object") {
        if (value instanceof RegExp) {
          return true;
        }
        if (FLG) {
          return test(value);
        }
        return nativeClass(value) === "[object RegExp]";
      }
      return false;
    }
    module.exports = isRegExp;
  }
});

// node_modules/@stdlib/assert/is-regexp/lib/index.js
var require_lib36 = __commonJS({
  "node_modules/@stdlib/assert/is-regexp/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main34();
    module.exports = main;
  }
});

// node_modules/@stdlib/string/base/replace/lib/main.js
var require_main35 = __commonJS({
  "node_modules/@stdlib/string/base/replace/lib/main.js"(exports, module) {
    "use strict";
    function replace(str, search, newval) {
      return str.replace(search, newval);
    }
    module.exports = replace;
  }
});

// node_modules/@stdlib/string/base/replace/lib/index.js
var require_lib37 = __commonJS({
  "node_modules/@stdlib/string/base/replace/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main35();
    module.exports = main;
  }
});

// node_modules/@stdlib/string/replace/lib/main.js
var require_main36 = __commonJS({
  "node_modules/@stdlib/string/replace/lib/main.js"(exports, module) {
    "use strict";
    var rescape = require_lib27();
    var isFunction = require_lib35();
    var isString = require_lib26().isPrimitive;
    var isRegExp = require_lib36();
    var format = require_lib3();
    var base = require_lib37();
    function replace(str, search, newval) {
      if (!isString(str)) {
        throw new TypeError(format("invalid argument. First argument must be a string. Value: `%s`.", str));
      }
      if (isString(search)) {
        search = new RegExp(rescape(search), "g");
      } else if (!isRegExp(search)) {
        throw new TypeError(format("invalid argument. Second argument must be a string or regular expression. Value: `%s`.", search));
      }
      if (!isString(newval) && !isFunction(newval)) {
        throw new TypeError(format("invalid argument. Third argument must be a string or replacement function. Value: `%s`.", newval));
      }
      return base(str, search, newval);
    }
    module.exports = replace;
  }
});

// node_modules/@stdlib/string/replace/lib/index.js
var require_lib38 = __commonJS({
  "node_modules/@stdlib/string/replace/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main36();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/tostring.js
var require_tostring3 = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/tostring.js"(exports, module) {
    "use strict";
    var replace = require_lib38();
    var real = require_lib24();
    var imag = require_lib25();
    var CTORS = {
      "int8": "new Int8Array( [ {{data}} ] )",
      "uint8": "new Uint8Array( [ {{data}} ] )",
      "uint8c": "new Uint8ClampedArray( [ {{data}} ] )",
      "int16": "new Int16Array( [ {{data}} ] )",
      "uint16": "new Uint16Array( [ {{data}} ] )",
      "int32": "new Int32Array( [ {{data}} ] )",
      "uint32": "new Uint32Array( [ {{data}} ] )",
      "float32": "new Float32Array( [ {{data}} ] )",
      "float64": "new Float64Array( [ {{data}} ] )",
      "generic": "[ {{data}} ]",
      "binary": "new Buffer( [ {{data}} ] )",
      "complex64": "new Complex64Array( [ {{data}} ] )",
      "complex128": "new Complex128Array( [ {{data}} ] )"
    };
    function toString() {
      var buffer;
      var ndims;
      var ctor;
      var str;
      var dt;
      var v;
      var i;
      ndims = this._shape.length;
      dt = this._dtype;
      str = "ndarray( '" + dt + "', ";
      buffer = "";
      if (this._length <= 100) {
        if (dt === "complex64" || dt === "complex128") {
          for (i = 0; i < this._length; i++) {
            v = this.iget(i);
            buffer += real(v) + ", " + imag(v);
            if (i < this._length - 1) {
              buffer += ", ";
            }
          }
        } else {
          for (i = 0; i < this._length; i++) {
            buffer += this.iget(i);
            if (i < this._length - 1) {
              buffer += ", ";
            }
          }
        }
      } else {
        if (dt === "complex64" || dt === "complex128") {
          for (i = 0; i < 3; i++) {
            v = this.iget(i);
            buffer += real(v) + ", " + imag(v);
            if (i < 2) {
              buffer += ", ";
            }
          }
        } else {
          for (i = 0; i < 3; i++) {
            buffer += this.iget(i);
            if (i < 2) {
              buffer += ", ";
            }
          }
        }
        buffer += ", ..., ";
        if (dt === "complex64" || dt === "complex128") {
          for (i = 2; i >= 0; i--) {
            v = this.iget(this._length - 1 - i);
            buffer += real(v) + ", " + imag(v);
            if (i > 0) {
              buffer += ", ";
            }
          }
        } else {
          for (i = 2; i >= 0; i--) {
            buffer += this.iget(this._length - 1 - i);
            if (i > 0) {
              buffer += ", ";
            }
          }
        }
      }
      ctor = CTORS[this.dtype];
      str += replace(ctor, "{{data}}", buffer);
      str += ", ";
      if (ndims === 0) {
        str += "[]";
      } else {
        str += "[ " + this._shape.join(", ") + " ]";
      }
      str += ", ";
      str += "[ ";
      if (ndims === 0) {
        str += "0";
      } else {
        for (i = 0; i < ndims; i++) {
          if (this._strides[i] < 0) {
            str += -this._strides[i];
          } else {
            str += this._strides[i];
          }
          if (i < ndims - 1) {
            str += ", ";
          }
        }
      }
      str += " ]";
      str += ", ";
      str += "0";
      str += ", ";
      str += "'" + this._order + "'";
      str += " )";
      return str;
    }
    module.exports = toString;
  }
});

// node_modules/@stdlib/assert/is-uint8array/lib/main.js
var require_main37 = __commonJS({
  "node_modules/@stdlib/assert/is-uint8array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasUint8Array = typeof Uint8Array === "function";
    function isUint8Array(value) {
      return hasUint8Array && value instanceof Uint8Array || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Uint8Array]";
    }
    module.exports = isUint8Array;
  }
});

// node_modules/@stdlib/assert/is-uint8array/lib/index.js
var require_lib39 = __commonJS({
  "node_modules/@stdlib/assert/is-uint8array/lib/index.js"(exports, module) {
    "use strict";
    var isUint8Array = require_main37();
    module.exports = isUint8Array;
  }
});

// node_modules/@stdlib/constants/uint8/max/lib/index.js
var require_lib40 = __commonJS({
  "node_modules/@stdlib/constants/uint8/max/lib/index.js"(exports, module) {
    "use strict";
    var UINT8_MAX = 255 | 0;
    module.exports = UINT8_MAX;
  }
});

// node_modules/@stdlib/assert/has-uint8array-support/lib/uint8array.js
var require_uint8array = __commonJS({
  "node_modules/@stdlib/assert/has-uint8array-support/lib/uint8array.js"(exports, module) {
    "use strict";
    var main = typeof Uint8Array === "function" ? Uint8Array : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-uint8array-support/lib/main.js
var require_main38 = __commonJS({
  "node_modules/@stdlib/assert/has-uint8array-support/lib/main.js"(exports, module) {
    "use strict";
    var isUint8Array = require_lib39();
    var UINT8_MAX = require_lib40();
    var GlobalUint8Array = require_uint8array();
    function hasUint8ArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalUint8Array !== "function") {
        return false;
      }
      try {
        arr = [1, 3.14, -3.14, UINT8_MAX + 1, UINT8_MAX + 2];
        arr = new GlobalUint8Array(arr);
        bool = isUint8Array(arr) && arr[0] === 1 && arr[1] === 3 && // truncation
        arr[2] === UINT8_MAX - 2 && // truncation and wrap around
        arr[3] === 0 && // wrap around
        arr[4] === 1;
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasUint8ArraySupport;
  }
});

// node_modules/@stdlib/assert/has-uint8array-support/lib/index.js
var require_lib41 = __commonJS({
  "node_modules/@stdlib/assert/has-uint8array-support/lib/index.js"(exports, module) {
    "use strict";
    var hasUint8ArraySupport = require_main38();
    module.exports = hasUint8ArraySupport;
  }
});

// node_modules/@stdlib/array/uint8/lib/main.js
var require_main39 = __commonJS({
  "node_modules/@stdlib/array/uint8/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Uint8Array === "function" ? Uint8Array : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/uint8/lib/polyfill.js
var require_polyfill4 = __commonJS({
  "node_modules/@stdlib/array/uint8/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/uint8/lib/index.js
var require_lib42 = __commonJS({
  "node_modules/@stdlib/array/uint8/lib/index.js"(exports, module) {
    "use strict";
    var hasUint8ArraySupport = require_lib41();
    var builtin = require_main39();
    var polyfill = require_polyfill4();
    var ctor;
    if (hasUint8ArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/assert/is-uint16array/lib/main.js
var require_main40 = __commonJS({
  "node_modules/@stdlib/assert/is-uint16array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasUint16Array = typeof Uint16Array === "function";
    function isUint16Array(value) {
      return hasUint16Array && value instanceof Uint16Array || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Uint16Array]";
    }
    module.exports = isUint16Array;
  }
});

// node_modules/@stdlib/assert/is-uint16array/lib/index.js
var require_lib43 = __commonJS({
  "node_modules/@stdlib/assert/is-uint16array/lib/index.js"(exports, module) {
    "use strict";
    var isUint16Array = require_main40();
    module.exports = isUint16Array;
  }
});

// node_modules/@stdlib/constants/uint16/max/lib/index.js
var require_lib44 = __commonJS({
  "node_modules/@stdlib/constants/uint16/max/lib/index.js"(exports, module) {
    "use strict";
    var UINT16_MAX = 65535 | 0;
    module.exports = UINT16_MAX;
  }
});

// node_modules/@stdlib/assert/has-uint16array-support/lib/uint16array.js
var require_uint16array = __commonJS({
  "node_modules/@stdlib/assert/has-uint16array-support/lib/uint16array.js"(exports, module) {
    "use strict";
    var main = typeof Uint16Array === "function" ? Uint16Array : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-uint16array-support/lib/main.js
var require_main41 = __commonJS({
  "node_modules/@stdlib/assert/has-uint16array-support/lib/main.js"(exports, module) {
    "use strict";
    var isUint16Array = require_lib43();
    var UINT16_MAX = require_lib44();
    var GlobalUint16Array = require_uint16array();
    function hasUint16ArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalUint16Array !== "function") {
        return false;
      }
      try {
        arr = [1, 3.14, -3.14, UINT16_MAX + 1, UINT16_MAX + 2];
        arr = new GlobalUint16Array(arr);
        bool = isUint16Array(arr) && arr[0] === 1 && arr[1] === 3 && // truncation
        arr[2] === UINT16_MAX - 2 && // truncation and wrap around
        arr[3] === 0 && // wrap around
        arr[4] === 1;
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasUint16ArraySupport;
  }
});

// node_modules/@stdlib/assert/has-uint16array-support/lib/index.js
var require_lib45 = __commonJS({
  "node_modules/@stdlib/assert/has-uint16array-support/lib/index.js"(exports, module) {
    "use strict";
    var hasUint16ArraySupport = require_main41();
    module.exports = hasUint16ArraySupport;
  }
});

// node_modules/@stdlib/array/uint16/lib/main.js
var require_main42 = __commonJS({
  "node_modules/@stdlib/array/uint16/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Uint16Array === "function" ? Uint16Array : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/uint16/lib/polyfill.js
var require_polyfill5 = __commonJS({
  "node_modules/@stdlib/array/uint16/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/uint16/lib/index.js
var require_lib46 = __commonJS({
  "node_modules/@stdlib/array/uint16/lib/index.js"(exports, module) {
    "use strict";
    var hasUint16ArraySupport = require_lib45();
    var builtin = require_main42();
    var polyfill = require_polyfill5();
    var ctor;
    if (hasUint16ArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/assert/is-little-endian/lib/ctors.js
var require_ctors = __commonJS({
  "node_modules/@stdlib/assert/is-little-endian/lib/ctors.js"(exports, module) {
    "use strict";
    var Uint8Array2 = require_lib42();
    var Uint16Array2 = require_lib46();
    var ctors = {
      "uint16": Uint16Array2,
      "uint8": Uint8Array2
    };
    module.exports = ctors;
  }
});

// node_modules/@stdlib/assert/is-little-endian/lib/main.js
var require_main43 = __commonJS({
  "node_modules/@stdlib/assert/is-little-endian/lib/main.js"(exports, module) {
    "use strict";
    var ctors = require_ctors();
    var bool;
    function isLittleEndian() {
      var uint16view;
      var uint8view;
      uint16view = new ctors["uint16"](1);
      uint16view[0] = 4660;
      uint8view = new ctors["uint8"](uint16view.buffer);
      return uint8view[0] === 52;
    }
    bool = isLittleEndian();
    module.exports = bool;
  }
});

// node_modules/@stdlib/assert/is-little-endian/lib/index.js
var require_lib47 = __commonJS({
  "node_modules/@stdlib/assert/is-little-endian/lib/index.js"(exports, module) {
    "use strict";
    var IS_LITTLE_ENDIAN = require_main43();
    module.exports = IS_LITTLE_ENDIAN;
  }
});

// node_modules/@stdlib/assert/is-arraybuffer/lib/main.js
var require_main44 = __commonJS({
  "node_modules/@stdlib/assert/is-arraybuffer/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasArrayBuffer = typeof ArrayBuffer === "function";
    function isArrayBuffer(value) {
      return hasArrayBuffer && value instanceof ArrayBuffer || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object ArrayBuffer]";
    }
    module.exports = isArrayBuffer;
  }
});

// node_modules/@stdlib/assert/is-arraybuffer/lib/index.js
var require_lib48 = __commonJS({
  "node_modules/@stdlib/assert/is-arraybuffer/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main44();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-float64array/lib/main.js
var require_main45 = __commonJS({
  "node_modules/@stdlib/assert/is-float64array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasFloat64Array = typeof Float64Array === "function";
    function isFloat64Array(value) {
      return hasFloat64Array && value instanceof Float64Array || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Float64Array]";
    }
    module.exports = isFloat64Array;
  }
});

// node_modules/@stdlib/assert/is-float64array/lib/index.js
var require_lib49 = __commonJS({
  "node_modules/@stdlib/assert/is-float64array/lib/index.js"(exports, module) {
    "use strict";
    var isFloat64Array = require_main45();
    module.exports = isFloat64Array;
  }
});

// node_modules/@stdlib/assert/has-float64array-support/lib/float64array.js
var require_float64array = __commonJS({
  "node_modules/@stdlib/assert/has-float64array-support/lib/float64array.js"(exports, module) {
    "use strict";
    var main = typeof Float64Array === "function" ? Float64Array : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-float64array-support/lib/main.js
var require_main46 = __commonJS({
  "node_modules/@stdlib/assert/has-float64array-support/lib/main.js"(exports, module) {
    "use strict";
    var isFloat64Array = require_lib49();
    var GlobalFloat64Array = require_float64array();
    function hasFloat64ArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalFloat64Array !== "function") {
        return false;
      }
      try {
        arr = new GlobalFloat64Array([1, 3.14, -3.14, NaN]);
        bool = isFloat64Array(arr) && arr[0] === 1 && arr[1] === 3.14 && arr[2] === -3.14 && arr[3] !== arr[3];
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasFloat64ArraySupport;
  }
});

// node_modules/@stdlib/assert/has-float64array-support/lib/index.js
var require_lib50 = __commonJS({
  "node_modules/@stdlib/assert/has-float64array-support/lib/index.js"(exports, module) {
    "use strict";
    var hasFloat64ArraySupport = require_main46();
    module.exports = hasFloat64ArraySupport;
  }
});

// node_modules/@stdlib/array/float64/lib/main.js
var require_main47 = __commonJS({
  "node_modules/@stdlib/array/float64/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Float64Array === "function" ? Float64Array : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/float64/lib/polyfill.js
var require_polyfill6 = __commonJS({
  "node_modules/@stdlib/array/float64/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/float64/lib/index.js
var require_lib51 = __commonJS({
  "node_modules/@stdlib/array/float64/lib/index.js"(exports, module) {
    "use strict";
    var hasFloat64ArraySupport = require_lib50();
    var builtin = require_main47();
    var polyfill = require_polyfill6();
    var ctor;
    if (hasFloat64ArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/assert/has-arraybuffer-support/lib/arraybuffer.js
var require_arraybuffer = __commonJS({
  "node_modules/@stdlib/assert/has-arraybuffer-support/lib/arraybuffer.js"(exports, module) {
    "use strict";
    var main = typeof ArrayBuffer === "function" ? ArrayBuffer : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-arraybuffer-support/lib/main.js
var require_main48 = __commonJS({
  "node_modules/@stdlib/assert/has-arraybuffer-support/lib/main.js"(exports, module) {
    "use strict";
    var isArrayBuffer = require_lib48();
    var Float64Array2 = require_lib51();
    var GlobalArrayBuffer = require_arraybuffer();
    function hasArrayBufferSupport() {
      var bool;
      var view;
      var buf;
      if (typeof GlobalArrayBuffer !== "function") {
        return false;
      }
      try {
        buf = new GlobalArrayBuffer(16);
        bool = isArrayBuffer(buf) && typeof GlobalArrayBuffer.isView === "function";
        if (bool) {
          view = new Float64Array2(buf);
          view[0] = -3.14;
          view[1] = NaN;
          bool = bool && GlobalArrayBuffer.isView(view) && buf.byteLength === 16 && view[0] === -3.14 && view[1] !== view[1];
        }
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasArrayBufferSupport;
  }
});

// node_modules/@stdlib/assert/has-arraybuffer-support/lib/index.js
var require_lib52 = __commonJS({
  "node_modules/@stdlib/assert/has-arraybuffer-support/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main48();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/buffer/lib/main.js
var require_main49 = __commonJS({
  "node_modules/@stdlib/array/buffer/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof ArrayBuffer === "function" ? ArrayBuffer : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/buffer/lib/polyfill.js
var require_polyfill7 = __commonJS({
  "node_modules/@stdlib/array/buffer/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/buffer/lib/index.js
var require_lib53 = __commonJS({
  "node_modules/@stdlib/array/buffer/lib/index.js"(exports, module) {
    "use strict";
    var hasArrayBufferSupport = require_lib52();
    var builtin = require_main49();
    var polyfill = require_polyfill7();
    var ctor;
    if (hasArrayBufferSupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/assert/is-dataview/lib/main.js
var require_main50 = __commonJS({
  "node_modules/@stdlib/assert/is-dataview/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasDataView = typeof DataView === "function";
    function isDataView(value) {
      return hasDataView && value instanceof DataView || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object DataView]";
    }
    module.exports = isDataView;
  }
});

// node_modules/@stdlib/assert/is-dataview/lib/index.js
var require_lib54 = __commonJS({
  "node_modules/@stdlib/assert/is-dataview/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main50();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-dataview-support/lib/dataview.js
var require_dataview = __commonJS({
  "node_modules/@stdlib/assert/has-dataview-support/lib/dataview.js"(exports, module) {
    "use strict";
    var main = typeof DataView === "function" ? DataView : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-dataview-support/lib/main.js
var require_main51 = __commonJS({
  "node_modules/@stdlib/assert/has-dataview-support/lib/main.js"(exports, module) {
    "use strict";
    var isDataView = require_lib54();
    var ArrayBuffer2 = require_lib53();
    var GlobalDataView = require_dataview();
    function hasDataViewSupport() {
      var bool;
      var view;
      var buf;
      if (typeof GlobalDataView !== "function") {
        return false;
      }
      try {
        buf = new ArrayBuffer2(24);
        view = new GlobalDataView(buf, 8);
        bool = isDataView(view) && typeof view.getFloat64 === "function" && typeof view.setFloat64 === "function";
        if (bool) {
          view.setFloat64(0, -3.14);
          view.setFloat64(8, NaN);
          bool = bool && view.buffer === buf && view.byteLength === 16 && view.byteOffset === 8 && view.getFloat64(0) === -3.14 && view.getFloat64(8) !== view.getFloat64(8);
        }
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasDataViewSupport;
  }
});

// node_modules/@stdlib/assert/has-dataview-support/lib/index.js
var require_lib55 = __commonJS({
  "node_modules/@stdlib/assert/has-dataview-support/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main51();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/dataview/lib/main.js
var require_main52 = __commonJS({
  "node_modules/@stdlib/array/dataview/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof DataView === "function" ? DataView : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/dataview/lib/polyfill.js
var require_polyfill8 = __commonJS({
  "node_modules/@stdlib/array/dataview/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/dataview/lib/index.js
var require_lib56 = __commonJS({
  "node_modules/@stdlib/array/dataview/lib/index.js"(exports, module) {
    "use strict";
    var hasDataViewSupport = require_lib55();
    var builtin = require_main52();
    var polyfill = require_polyfill8();
    var ctor;
    if (hasDataViewSupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/bigint/ctor/lib/main.js
var require_main53 = __commonJS({
  "node_modules/@stdlib/bigint/ctor/lib/main.js"(exports, module) {
    "use strict";
    var BigInteger = typeof BigInt === "function" ? BigInt : void 0;
    module.exports = BigInteger;
  }
});

// node_modules/@stdlib/bigint/ctor/lib/index.js
var require_lib57 = __commonJS({
  "node_modules/@stdlib/bigint/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main53();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/dtypes/lib/dtypes.json
var require_dtypes = __commonJS({
  "node_modules/@stdlib/ndarray/dtypes/lib/dtypes.json"(exports, module) {
    module.exports = {
      all: [
        "binary",
        "bool",
        "complex64",
        "complex128",
        "float32",
        "float64",
        "generic",
        "int16",
        "int32",
        "int8",
        "uint16",
        "uint32",
        "uint8",
        "uint8c"
      ],
      typed: [
        "binary",
        "bool",
        "complex64",
        "complex128",
        "float32",
        "float64",
        "int16",
        "int32",
        "int8",
        "uint16",
        "uint32",
        "uint8",
        "uint8c"
      ],
      floating_point: [
        "complex64",
        "complex128",
        "float32",
        "float64"
      ],
      real_floating_point: [
        "float32",
        "float64"
      ],
      complex_floating_point: [
        "complex64",
        "complex128"
      ],
      boolean: [
        "bool"
      ],
      integer: [
        "int16",
        "int32",
        "int8",
        "uint16",
        "uint32",
        "uint8",
        "uint8c"
      ],
      signed_integer: [
        "int16",
        "int32",
        "int8"
      ],
      unsigned_integer: [
        "uint16",
        "uint32",
        "uint8",
        "uint8c"
      ],
      real: [
        "float32",
        "float64",
        "int16",
        "int32",
        "int8",
        "uint16",
        "uint32",
        "uint8",
        "uint8c"
      ],
      numeric: [
        "complex64",
        "complex128",
        "float32",
        "float64",
        "int16",
        "int32",
        "int8",
        "uint16",
        "uint32",
        "uint8",
        "uint8c"
      ]
    };
  }
});

// node_modules/@stdlib/ndarray/dtypes/lib/main.js
var require_main54 = __commonJS({
  "node_modules/@stdlib/ndarray/dtypes/lib/main.js"(exports, module) {
    "use strict";
    var replace = require_lib37();
    var DTYPES = require_dtypes();
    var RE_SUFFIX = /_and_generic$/;
    function dtypes() {
      var kind;
      var out;
      var FLG;
      if (arguments.length === 0) {
        return DTYPES.all.slice();
      }
      FLG = false;
      kind = arguments[0];
      if (RE_SUFFIX.test(kind)) {
        kind = replace(kind, RE_SUFFIX, "");
        if (kind !== "all") {
          FLG = true;
        }
      }
      out = DTYPES[kind];
      out = out ? out.slice() : [];
      if (FLG && out.length > 0) {
        out.push("generic");
      }
      return out;
    }
    module.exports = dtypes;
  }
});

// node_modules/@stdlib/ndarray/dtypes/lib/enum.js
var require_enum = __commonJS({
  "node_modules/@stdlib/ndarray/dtypes/lib/enum.js"(exports, module) {
    "use strict";
    function enumeration() {
      return {
        // Boolean data types:
        "bool": 0,
        // Integer data types:
        "int8": 1,
        "uint8": 2,
        "uint8c": 3,
        "int16": 4,
        "uint16": 5,
        "int32": 6,
        "uint32": 7,
        "int64": 8,
        "uint64": 9,
        // 'int128': 10, // uncomment once supported
        // 'uint128': 11,
        // 'int256': 12,
        // 'uint256': 13,
        // Floating-point data types:
        // 'float16': 14,
        // 'bfloat16': 15,
        "float32": 10,
        "float64": 11,
        // 'float128': 18, // uncomment once supported
        // Complex floating-point number data types:
        "complex64": 12,
        "complex128": 13,
        // Data type for "binary" data (i.e., data stored in a Node.js `Buffer` object):
        "binary": 14,
        // Data type for "generic" JavaScript values (objects):
        "generic": 15,
        // Define a signaling value which is guaranteed not to be a valid type enumeration value:
        "notype": 17,
        // Indicate the start of user defined type numbers (leaving room for type growth above):
        "userdefined_type": 256
      };
    }
    module.exports = enumeration;
  }
});

// node_modules/@stdlib/utils/define-read-only-property/lib/main.js
var require_main55 = __commonJS({
  "node_modules/@stdlib/utils/define-read-only-property/lib/main.js"(exports, module) {
    "use strict";
    var defineProperty = require_lib4();
    function setReadOnly(obj, prop, value) {
      defineProperty(obj, prop, {
        "configurable": false,
        "enumerable": true,
        "writable": false,
        "value": value
      });
    }
    module.exports = setReadOnly;
  }
});

// node_modules/@stdlib/utils/define-read-only-property/lib/index.js
var require_lib58 = __commonJS({
  "node_modules/@stdlib/utils/define-read-only-property/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main55();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/keys/lib/builtin.js
var require_builtin2 = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/builtin.js"(exports, module) {
    "use strict";
    function keys(value) {
      return Object.keys(Object(value));
    }
    module.exports = keys;
  }
});

// node_modules/@stdlib/utils/keys/lib/has_arguments_bug.js
var require_has_arguments_bug = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/has_arguments_bug.js"(exports, module) {
    "use strict";
    var keys = require_builtin2();
    function test() {
      return (keys(arguments) || "").length !== 2;
    }
    function check() {
      return test(1, 2);
    }
    module.exports = check;
  }
});

// node_modules/@stdlib/utils/keys/lib/has_builtin.js
var require_has_builtin = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/has_builtin.js"(exports, module) {
    "use strict";
    var bool = typeof Object.keys !== "undefined";
    module.exports = bool;
  }
});

// node_modules/@stdlib/assert/is-arguments/lib/main.js
var require_main56 = __commonJS({
  "node_modules/@stdlib/assert/is-arguments/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    function isArguments(value) {
      return nativeClass(value) === "[object Arguments]";
    }
    module.exports = isArguments;
  }
});

// node_modules/@stdlib/assert/is-arguments/lib/detect.js
var require_detect = __commonJS({
  "node_modules/@stdlib/assert/is-arguments/lib/detect.js"(exports, module) {
    "use strict";
    var isArguments = require_main56();
    var bool;
    function detect() {
      return isArguments(arguments);
    }
    bool = detect();
    module.exports = bool;
  }
});

// node_modules/@stdlib/assert/is-number/lib/primitive.js
var require_primitive3 = __commonJS({
  "node_modules/@stdlib/assert/is-number/lib/primitive.js"(exports, module) {
    "use strict";
    function isNumber(value) {
      return typeof value === "number";
    }
    module.exports = isNumber;
  }
});

// node_modules/@stdlib/number/ctor/lib/main.js
var require_main57 = __commonJS({
  "node_modules/@stdlib/number/ctor/lib/main.js"(exports, module) {
    "use strict";
    module.exports = Number;
  }
});

// node_modules/@stdlib/number/ctor/lib/index.js
var require_lib59 = __commonJS({
  "node_modules/@stdlib/number/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main57();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-number/lib/tostring.js
var require_tostring4 = __commonJS({
  "node_modules/@stdlib/assert/is-number/lib/tostring.js"(exports, module) {
    "use strict";
    var Number2 = require_lib59();
    var toString = Number2.prototype.toString;
    module.exports = toString;
  }
});

// node_modules/@stdlib/assert/is-number/lib/try2serialize.js
var require_try2serialize2 = __commonJS({
  "node_modules/@stdlib/assert/is-number/lib/try2serialize.js"(exports, module) {
    "use strict";
    var toString = require_tostring4();
    function test(value) {
      try {
        toString.call(value);
        return true;
      } catch (err) {
        return false;
      }
    }
    module.exports = test;
  }
});

// node_modules/@stdlib/assert/is-number/lib/object.js
var require_object3 = __commonJS({
  "node_modules/@stdlib/assert/is-number/lib/object.js"(exports, module) {
    "use strict";
    var hasToStringTag = require_lib11();
    var nativeClass = require_lib14();
    var Number2 = require_lib59();
    var test = require_try2serialize2();
    var FLG = hasToStringTag();
    function isNumber(value) {
      if (typeof value === "object") {
        if (value instanceof Number2) {
          return true;
        }
        if (FLG) {
          return test(value);
        }
        return nativeClass(value) === "[object Number]";
      }
      return false;
    }
    module.exports = isNumber;
  }
});

// node_modules/@stdlib/assert/is-number/lib/main.js
var require_main58 = __commonJS({
  "node_modules/@stdlib/assert/is-number/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive3();
    var isObject = require_object3();
    function isNumber(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isNumber;
  }
});

// node_modules/@stdlib/assert/is-number/lib/index.js
var require_lib60 = __commonJS({
  "node_modules/@stdlib/assert/is-number/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main58();
    var isPrimitive = require_primitive3();
    var isObject = require_object3();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// node_modules/@stdlib/math/base/assert/is-nan/lib/main.js
var require_main59 = __commonJS({
  "node_modules/@stdlib/math/base/assert/is-nan/lib/main.js"(exports, module) {
    "use strict";
    function isnan(x) {
      return x !== x;
    }
    module.exports = isnan;
  }
});

// node_modules/@stdlib/math/base/assert/is-nan/lib/index.js
var require_lib61 = __commonJS({
  "node_modules/@stdlib/math/base/assert/is-nan/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main59();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-nan/lib/primitive.js
var require_primitive4 = __commonJS({
  "node_modules/@stdlib/assert/is-nan/lib/primitive.js"(exports, module) {
    "use strict";
    var isNumber = require_lib60().isPrimitive;
    var isNan = require_lib61();
    function isnan(value) {
      return isNumber(value) && isNan(value);
    }
    module.exports = isnan;
  }
});

// node_modules/@stdlib/assert/is-nan/lib/object.js
var require_object4 = __commonJS({
  "node_modules/@stdlib/assert/is-nan/lib/object.js"(exports, module) {
    "use strict";
    var isNumber = require_lib60().isObject;
    var isNan = require_lib61();
    function isnan(value) {
      return isNumber(value) && isNan(value.valueOf());
    }
    module.exports = isnan;
  }
});

// node_modules/@stdlib/assert/is-nan/lib/main.js
var require_main60 = __commonJS({
  "node_modules/@stdlib/assert/is-nan/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive4();
    var isObject = require_object4();
    function isnan(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isnan;
  }
});

// node_modules/@stdlib/assert/is-nan/lib/index.js
var require_lib62 = __commonJS({
  "node_modules/@stdlib/assert/is-nan/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main60();
    var isPrimitive = require_primitive4();
    var isObject = require_object4();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// node_modules/@stdlib/constants/float64/pinf/lib/index.js
var require_lib63 = __commonJS({
  "node_modules/@stdlib/constants/float64/pinf/lib/index.js"(exports, module) {
    "use strict";
    var FLOAT64_PINF = Number.POSITIVE_INFINITY;
    module.exports = FLOAT64_PINF;
  }
});

// node_modules/@stdlib/constants/float64/ninf/lib/index.js
var require_lib64 = __commonJS({
  "node_modules/@stdlib/constants/float64/ninf/lib/index.js"(exports, module) {
    "use strict";
    var Number2 = require_lib59();
    var FLOAT64_NINF = Number2.NEGATIVE_INFINITY;
    module.exports = FLOAT64_NINF;
  }
});

// node_modules/@stdlib/assert/is-integer/lib/integer.js
var require_integer = __commonJS({
  "node_modules/@stdlib/assert/is-integer/lib/integer.js"(exports, module) {
    "use strict";
    var PINF = require_lib63();
    var NINF = require_lib64();
    var isInt = require_lib7();
    function isInteger(value) {
      return value < PINF && value > NINF && isInt(value);
    }
    module.exports = isInteger;
  }
});

// node_modules/@stdlib/assert/is-integer/lib/primitive.js
var require_primitive5 = __commonJS({
  "node_modules/@stdlib/assert/is-integer/lib/primitive.js"(exports, module) {
    "use strict";
    var isNumber = require_lib60().isPrimitive;
    var isInt = require_integer();
    function isInteger(value) {
      return isNumber(value) && isInt(value);
    }
    module.exports = isInteger;
  }
});

// node_modules/@stdlib/assert/is-integer/lib/object.js
var require_object5 = __commonJS({
  "node_modules/@stdlib/assert/is-integer/lib/object.js"(exports, module) {
    "use strict";
    var isNumber = require_lib60().isObject;
    var isInt = require_integer();
    function isInteger(value) {
      return isNumber(value) && isInt(value.valueOf());
    }
    module.exports = isInteger;
  }
});

// node_modules/@stdlib/assert/is-integer/lib/main.js
var require_main61 = __commonJS({
  "node_modules/@stdlib/assert/is-integer/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive5();
    var isObject = require_object5();
    function isInteger(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isInteger;
  }
});

// node_modules/@stdlib/assert/is-integer/lib/index.js
var require_lib65 = __commonJS({
  "node_modules/@stdlib/assert/is-integer/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main61();
    var isPrimitive = require_primitive5();
    var isObject = require_object5();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-enumerable-property/lib/native.js
var require_native = __commonJS({
  "node_modules/@stdlib/assert/is-enumerable-property/lib/native.js"(exports, module) {
    "use strict";
    var isEnumerableProperty = Object.prototype.propertyIsEnumerable;
    module.exports = isEnumerableProperty;
  }
});

// node_modules/@stdlib/assert/is-enumerable-property/lib/has_string_enumerability_bug.js
var require_has_string_enumerability_bug = __commonJS({
  "node_modules/@stdlib/assert/is-enumerable-property/lib/has_string_enumerability_bug.js"(exports, module) {
    "use strict";
    var isEnum = require_native();
    var bool;
    function detect() {
      return !isEnum.call("beep", "0");
    }
    bool = detect();
    module.exports = bool;
  }
});

// node_modules/@stdlib/assert/is-enumerable-property/lib/main.js
var require_main62 = __commonJS({
  "node_modules/@stdlib/assert/is-enumerable-property/lib/main.js"(exports, module) {
    "use strict";
    var isString = require_lib26();
    var isnan = require_lib62().isPrimitive;
    var isInteger = require_lib65().isPrimitive;
    var isEnum = require_native();
    var hasStringEnumBug = require_has_string_enumerability_bug();
    function isEnumerableProperty(value, property) {
      var bool;
      if (value === void 0 || value === null) {
        return false;
      }
      bool = isEnum.call(value, property);
      if (!bool && hasStringEnumBug && isString(value)) {
        property = +property;
        return !isnan(property) && isInteger(property) && property >= 0 && property < value.length;
      }
      return bool;
    }
    module.exports = isEnumerableProperty;
  }
});

// node_modules/@stdlib/assert/is-enumerable-property/lib/index.js
var require_lib66 = __commonJS({
  "node_modules/@stdlib/assert/is-enumerable-property/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main62();
    module.exports = main;
  }
});

// node_modules/@stdlib/constants/uint32/max/lib/index.js
var require_lib67 = __commonJS({
  "node_modules/@stdlib/constants/uint32/max/lib/index.js"(exports, module) {
    "use strict";
    var UINT32_MAX = 4294967295;
    module.exports = UINT32_MAX;
  }
});

// node_modules/@stdlib/assert/is-arguments/lib/polyfill.js
var require_polyfill9 = __commonJS({
  "node_modules/@stdlib/assert/is-arguments/lib/polyfill.js"(exports, module) {
    "use strict";
    var hasOwnProp = require_lib12();
    var isEnumerableProperty = require_lib66();
    var isArray = require_lib29();
    var isInteger = require_lib7();
    var MAX_LENGTH = require_lib67();
    function isArguments(value) {
      return value !== null && typeof value === "object" && !isArray(value) && typeof value.length === "number" && isInteger(value.length) && value.length >= 0 && value.length <= MAX_LENGTH && hasOwnProp(value, "callee") && !isEnumerableProperty(value, "callee");
    }
    module.exports = isArguments;
  }
});

// node_modules/@stdlib/assert/is-arguments/lib/index.js
var require_lib68 = __commonJS({
  "node_modules/@stdlib/assert/is-arguments/lib/index.js"(exports, module) {
    "use strict";
    var hasArgumentsClass = require_detect();
    var main = require_main56();
    var polyfill = require_polyfill9();
    var isArguments;
    if (hasArgumentsClass) {
      isArguments = main;
    } else {
      isArguments = polyfill;
    }
    module.exports = isArguments;
  }
});

// node_modules/@stdlib/utils/keys/lib/builtin_wrapper.js
var require_builtin_wrapper = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/builtin_wrapper.js"(exports, module) {
    "use strict";
    var isArguments = require_lib68();
    var builtin = require_builtin2();
    var slice = Array.prototype.slice;
    function keys(value) {
      if (isArguments(value)) {
        return builtin(slice.call(value));
      }
      return builtin(value);
    }
    module.exports = keys;
  }
});

// node_modules/@stdlib/utils/noop/lib/main.js
var require_main63 = __commonJS({
  "node_modules/@stdlib/utils/noop/lib/main.js"(exports, module) {
    "use strict";
    function noop() {
    }
    module.exports = noop;
  }
});

// node_modules/@stdlib/utils/noop/lib/index.js
var require_lib69 = __commonJS({
  "node_modules/@stdlib/utils/noop/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main63();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/keys/lib/has_enumerable_prototype_bug.js
var require_has_enumerable_prototype_bug = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/has_enumerable_prototype_bug.js"(exports, module) {
    "use strict";
    var isEnumerableProperty = require_lib66();
    var noop = require_lib69();
    var bool = isEnumerableProperty(noop, "prototype");
    module.exports = bool;
  }
});

// node_modules/@stdlib/utils/keys/lib/has_non_enumerable_properties_bug.js
var require_has_non_enumerable_properties_bug = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/has_non_enumerable_properties_bug.js"(exports, module) {
    "use strict";
    var isEnumerableProperty = require_lib66();
    var obj = {
      "toString": null
    };
    var bool = !isEnumerableProperty(obj, "toString");
    module.exports = bool;
  }
});

// node_modules/@stdlib/constants/array/max-typed-array-length/lib/index.js
var require_lib70 = __commonJS({
  "node_modules/@stdlib/constants/array/max-typed-array-length/lib/index.js"(exports, module) {
    "use strict";
    var MAX_TYPED_ARRAY_LENGTH = 9007199254740991;
    module.exports = MAX_TYPED_ARRAY_LENGTH;
  }
});

// node_modules/@stdlib/assert/is-collection/lib/main.js
var require_main64 = __commonJS({
  "node_modules/@stdlib/assert/is-collection/lib/main.js"(exports, module) {
    "use strict";
    var isInteger = require_lib7();
    var MAX_LENGTH = require_lib70();
    function isCollection(value) {
      return typeof value === "object" && value !== null && typeof value.length === "number" && isInteger(value.length) && value.length >= 0 && value.length <= MAX_LENGTH;
    }
    module.exports = isCollection;
  }
});

// node_modules/@stdlib/assert/is-collection/lib/index.js
var require_lib71 = __commonJS({
  "node_modules/@stdlib/assert/is-collection/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main64();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/index-of/lib/main.js
var require_main65 = __commonJS({
  "node_modules/@stdlib/utils/index-of/lib/main.js"(exports, module) {
    "use strict";
    var isnan = require_lib62();
    var isCollection = require_lib71();
    var isString = require_lib26().isPrimitive;
    var isInteger = require_lib65().isPrimitive;
    var format = require_lib3();
    function indexOf(arr, searchElement, fromIndex) {
      var len;
      var i;
      if (!isCollection(arr) && !isString(arr)) {
        throw new TypeError(format("invalid argument. First argument must be an array-like object. Value: `%s`.", arr));
      }
      len = arr.length;
      if (len === 0) {
        return -1;
      }
      if (arguments.length === 3) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format("invalid argument. Third argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex >= 0) {
          if (fromIndex >= len) {
            return -1;
          }
          i = fromIndex;
        } else {
          i = len + fromIndex;
          if (i < 0) {
            i = 0;
          }
        }
      } else {
        i = 0;
      }
      if (isnan(searchElement)) {
        for (; i < len; i++) {
          if (isnan(arr[i])) {
            return i;
          }
        }
      } else {
        for (; i < len; i++) {
          if (arr[i] === searchElement) {
            return i;
          }
        }
      }
      return -1;
    }
    module.exports = indexOf;
  }
});

// node_modules/@stdlib/utils/index-of/lib/index.js
var require_lib72 = __commonJS({
  "node_modules/@stdlib/utils/index-of/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main65();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/keys/lib/is_constructor_prototype.js
var require_is_constructor_prototype = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/is_constructor_prototype.js"(exports, module) {
    "use strict";
    function isConstructorPrototype(value) {
      return value.constructor && value.constructor.prototype === value;
    }
    module.exports = isConstructorPrototype;
  }
});

// node_modules/@stdlib/utils/keys/lib/excluded_keys.json
var require_excluded_keys = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/excluded_keys.json"(exports, module) {
    module.exports = [
      "console",
      "external",
      "frame",
      "frameElement",
      "frames",
      "innerHeight",
      "innerWidth",
      "outerHeight",
      "outerWidth",
      "pageXOffset",
      "pageYOffset",
      "parent",
      "scrollLeft",
      "scrollTop",
      "scrollX",
      "scrollY",
      "self",
      "webkitIndexedDB",
      "webkitStorageInfo",
      "window"
    ];
  }
});

// node_modules/@stdlib/utils/keys/lib/window.js
var require_window2 = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/window.js"(exports, module) {
    "use strict";
    var w = typeof window === "undefined" ? void 0 : window;
    module.exports = w;
  }
});

// node_modules/@stdlib/utils/keys/lib/has_automation_equality_bug.js
var require_has_automation_equality_bug = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/has_automation_equality_bug.js"(exports, module) {
    "use strict";
    var hasOwnProp = require_lib12();
    var indexOf = require_lib72();
    var typeOf = require_lib34();
    var isConstructorPrototype = require_is_constructor_prototype();
    var EXCLUDED_KEYS = require_excluded_keys();
    var win = require_window2();
    var bool;
    function check() {
      var k;
      if (typeOf(win) === "undefined") {
        return false;
      }
      for (k in win) {
        try {
          if (indexOf(EXCLUDED_KEYS, k) === -1 && hasOwnProp(win, k) && win[k] !== null && typeOf(win[k]) === "object") {
            isConstructorPrototype(win[k]);
          }
        } catch (err) {
          return true;
        }
      }
      return false;
    }
    bool = check();
    module.exports = bool;
  }
});

// node_modules/@stdlib/utils/keys/lib/has_window.js
var require_has_window = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/has_window.js"(exports, module) {
    "use strict";
    var bool = typeof window !== "undefined";
    module.exports = bool;
  }
});

// node_modules/@stdlib/utils/keys/lib/is_constructor_prototype_wrapper.js
var require_is_constructor_prototype_wrapper = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/is_constructor_prototype_wrapper.js"(exports, module) {
    "use strict";
    var hasAutomationEqualityBug = require_has_automation_equality_bug();
    var isConstructorPrototype = require_is_constructor_prototype();
    var HAS_WINDOW = require_has_window();
    function wrapper(value) {
      if (HAS_WINDOW === false && !hasAutomationEqualityBug) {
        return isConstructorPrototype(value);
      }
      try {
        return isConstructorPrototype(value);
      } catch (error) {
        return false;
      }
    }
    module.exports = wrapper;
  }
});

// node_modules/@stdlib/utils/keys/lib/non_enumerable.json
var require_non_enumerable = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/non_enumerable.json"(exports, module) {
    module.exports = [
      "toString",
      "toLocaleString",
      "valueOf",
      "hasOwnProperty",
      "isPrototypeOf",
      "propertyIsEnumerable",
      "constructor"
    ];
  }
});

// node_modules/@stdlib/utils/keys/lib/polyfill.js
var require_polyfill10 = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/polyfill.js"(exports, module) {
    "use strict";
    var isObjectLike = require_lib31();
    var hasOwnProp = require_lib12();
    var isArguments = require_lib68();
    var HAS_ENUM_PROTO_BUG = require_has_enumerable_prototype_bug();
    var HAS_NON_ENUM_PROPS_BUG = require_has_non_enumerable_properties_bug();
    var isConstructorPrototype = require_is_constructor_prototype_wrapper();
    var NON_ENUMERABLE = require_non_enumerable();
    function keys(value) {
      var skipConstructor;
      var skipPrototype;
      var isFcn;
      var out;
      var k;
      var p;
      var i;
      out = [];
      if (isArguments(value)) {
        for (i = 0; i < value.length; i++) {
          out.push(i.toString());
        }
        return out;
      }
      if (typeof value === "string") {
        if (value.length > 0 && !hasOwnProp(value, "0")) {
          for (i = 0; i < value.length; i++) {
            out.push(i.toString());
          }
        }
      } else {
        isFcn = typeof value === "function";
        if (isFcn === false && !isObjectLike(value)) {
          return out;
        }
        skipPrototype = HAS_ENUM_PROTO_BUG && isFcn;
      }
      for (k in value) {
        if (!(skipPrototype && k === "prototype") && hasOwnProp(value, k)) {
          out.push(String(k));
        }
      }
      if (HAS_NON_ENUM_PROPS_BUG) {
        skipConstructor = isConstructorPrototype(value);
        for (i = 0; i < NON_ENUMERABLE.length; i++) {
          p = NON_ENUMERABLE[i];
          if (!(skipConstructor && p === "constructor") && hasOwnProp(value, p)) {
            out.push(String(p));
          }
        }
      }
      return out;
    }
    module.exports = keys;
  }
});

// node_modules/@stdlib/utils/keys/lib/main.js
var require_main66 = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/main.js"(exports, module) {
    "use strict";
    var hasArgumentsBug = require_has_arguments_bug();
    var HAS_BUILTIN = require_has_builtin();
    var builtin = require_builtin2();
    var wrapper = require_builtin_wrapper();
    var polyfill = require_polyfill10();
    var keys;
    if (HAS_BUILTIN) {
      if (hasArgumentsBug()) {
        keys = wrapper;
      } else {
        keys = builtin;
      }
    } else {
      keys = polyfill;
    }
    module.exports = keys;
  }
});

// node_modules/@stdlib/utils/keys/lib/index.js
var require_lib73 = __commonJS({
  "node_modules/@stdlib/utils/keys/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main66();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/dtypes/lib/assign.js
var require_assign2 = __commonJS({
  "node_modules/@stdlib/ndarray/dtypes/lib/assign.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib58();
    var objectKeys = require_lib73();
    function assign(target, source) {
      var keys;
      var k;
      var i;
      keys = objectKeys(source);
      for (i = 0; i < keys.length; i++) {
        k = keys[i];
        setReadOnly(target, k, source[k]);
      }
      return target;
    }
    module.exports = assign;
  }
});

// node_modules/@stdlib/ndarray/dtypes/lib/index.js
var require_lib74 = __commonJS({
  "node_modules/@stdlib/ndarray/dtypes/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main54();
    var enumeration = require_enum();
    var assign = require_assign2();
    setReadOnly(main, "enum", enumeration);
    assign(main, enumeration());
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/orders/lib/orders.json
var require_orders = __commonJS({
  "node_modules/@stdlib/ndarray/orders/lib/orders.json"(exports, module) {
    module.exports = [
      "row-major",
      "column-major"
    ];
  }
});

// node_modules/@stdlib/ndarray/orders/lib/main.js
var require_main67 = __commonJS({
  "node_modules/@stdlib/ndarray/orders/lib/main.js"(exports, module) {
    "use strict";
    var ORDERS = require_orders();
    function orders() {
      return ORDERS.slice();
    }
    module.exports = orders;
  }
});

// node_modules/@stdlib/blas/base/layouts/lib/data.json
var require_data = __commonJS({
  "node_modules/@stdlib/blas/base/layouts/lib/data.json"(exports, module) {
    module.exports = [
      "row-major",
      "column-major"
    ];
  }
});

// node_modules/@stdlib/blas/base/layouts/lib/main.js
var require_main68 = __commonJS({
  "node_modules/@stdlib/blas/base/layouts/lib/main.js"(exports, module) {
    "use strict";
    var DATA = require_data();
    function layouts() {
      return DATA.slice();
    }
    module.exports = layouts;
  }
});

// node_modules/@stdlib/blas/base/layouts/lib/enum.js
var require_enum2 = __commonJS({
  "node_modules/@stdlib/blas/base/layouts/lib/enum.js"(exports, module) {
    "use strict";
    function enumerated() {
      return {
        // Row-major (C-style):
        "row-major": 101,
        // Column-major (Fortran-style):
        "column-major": 102
      };
    }
    module.exports = enumerated;
  }
});

// node_modules/@stdlib/blas/base/layouts/lib/index.js
var require_lib75 = __commonJS({
  "node_modules/@stdlib/blas/base/layouts/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main68();
    var enumeration = require_enum2();
    setReadOnly(main, "enum", enumeration);
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/orders/lib/enum.js
var require_enum3 = __commonJS({
  "node_modules/@stdlib/ndarray/orders/lib/enum.js"(exports, module) {
    "use strict";
    var layouts = require_lib75().enum;
    var LAYOUTS = layouts();
    function enumerated() {
      return {
        // Row-major (C-style):
        "row-major": LAYOUTS["row-major"],
        // Column-major (Fortran-style):
        "column-major": LAYOUTS["column-major"]
      };
    }
    module.exports = enumerated;
  }
});

// node_modules/@stdlib/ndarray/orders/lib/index.js
var require_lib76 = __commonJS({
  "node_modules/@stdlib/ndarray/orders/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main67();
    var enumeration = require_enum3();
    setReadOnly(main, "enum", enumeration);
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/index-modes/lib/modes.json
var require_modes = __commonJS({
  "node_modules/@stdlib/ndarray/index-modes/lib/modes.json"(exports, module) {
    module.exports = [
      "throw",
      "normalize",
      "clamp",
      "wrap"
    ];
  }
});

// node_modules/@stdlib/ndarray/index-modes/lib/main.js
var require_main69 = __commonJS({
  "node_modules/@stdlib/ndarray/index-modes/lib/main.js"(exports, module) {
    "use strict";
    var MODES = require_modes();
    function modes() {
      return MODES.slice();
    }
    module.exports = modes;
  }
});

// node_modules/@stdlib/ndarray/index-modes/lib/enum.js
var require_enum4 = __commonJS({
  "node_modules/@stdlib/ndarray/index-modes/lib/enum.js"(exports, module) {
    "use strict";
    function enumerated() {
      return {
        "throw": 1,
        "clamp": 2,
        "wrap": 3,
        "normalize": 4
      };
    }
    module.exports = enumerated;
  }
});

// node_modules/@stdlib/ndarray/index-modes/lib/index.js
var require_lib77 = __commonJS({
  "node_modules/@stdlib/ndarray/index-modes/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var modes = require_main69();
    var enumeration = require_enum4();
    setReadOnly(modes, "enum", enumeration);
    module.exports = modes;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/meta2dataview.js
var require_meta2dataview = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/meta2dataview.js"(exports, module) {
    "use strict";
    var IS_LITTLE_ENDIAN = require_lib47();
    var ArrayBuffer2 = require_lib53();
    var DataView2 = require_lib56();
    var BigInt2 = require_lib57();
    var dtypes = require_lib74().enum;
    var orders = require_lib76().enum;
    var modes = require_lib77().enum;
    var DTYPES = dtypes();
    var ORDERS = orders();
    var MODES = modes();
    function meta2dataview() {
      var nbytes;
      var flgs;
      var len;
      var dt;
      var sh;
      var st;
      var sm;
      var v;
      var m;
      var o;
      var s;
      var N;
      var M;
      var i;
      m = this._mode || "throw";
      sm = this._submode || [m];
      N = this._ndims;
      M = sm.length;
      len = 33 + N * 16 + M;
      v = this.__meta_dataview__;
      if (v && v.byteLength === len) {
        return v;
      }
      v = new DataView2(new ArrayBuffer2(len));
      sh = this._shape;
      st = this._strides;
      dt = this._dtype;
      nbytes = this._bytesPerElement;
      o = 0;
      v.setInt8(o, IS_LITTLE_ENDIAN ? 1 : 0);
      o += 1;
      v.setInt16(o, DTYPES[dt], IS_LITTLE_ENDIAN);
      o += 2;
      v.setBigInt64(o, BigInt2(N), IS_LITTLE_ENDIAN);
      s = N * 8;
      o += 8;
      for (i = 0; i < N; i++) {
        v.setBigInt64(o, BigInt2(sh[i]), IS_LITTLE_ENDIAN);
        v.setBigInt64(o + s, BigInt2(st[i] * nbytes), IS_LITTLE_ENDIAN);
        o += 8;
      }
      o += s;
      v.setBigInt64(o, BigInt2(this._offset * nbytes), IS_LITTLE_ENDIAN);
      o += 8;
      v.setInt8(o, ORDERS[this._order]);
      o += 1;
      v.setInt8(o, MODES[m]);
      o += 1;
      v.setBigInt64(o, BigInt2(M), IS_LITTLE_ENDIAN);
      o += 8;
      for (i = 0; i < M; i++) {
        v.setInt8(o, MODES[sm[i]]);
        o += 1;
      }
      flgs = 0 | 0;
      flgs |= this._flags.READONLY ? 4 : 0;
      v.setInt32(o, flgs, IS_LITTLE_ENDIAN);
      this.__meta_dataview__ = v;
      return v;
    }
    module.exports = meta2dataview;
  }
});

// node_modules/@stdlib/number/float64/base/to-int64-bytes/lib/main.js
var require_main70 = __commonJS({
  "node_modules/@stdlib/number/float64/base/to-int64-bytes/lib/main.js"(exports, module) {
    "use strict";
    var IS_LITTLE_ENDIAN = require_lib47();
    var Uint8Array2 = require_lib42();
    var DataView2 = require_lib56();
    var floor = require_lib6();
    var LOW_MASK = 4294967295 >>> 0;
    var TWO_32 = 4294967296;
    function float64ToInt64Bytes(x) {
      var bytes;
      var view;
      var hi;
      var lo;
      bytes = new Uint8Array2(8);
      if (x === 0) {
        return bytes;
      }
      lo = (x & LOW_MASK) >>> 0;
      hi = floor(x / TWO_32);
      view = new DataView2(bytes.buffer);
      if (IS_LITTLE_ENDIAN) {
        view.setUint32(0, lo, IS_LITTLE_ENDIAN);
        view.setUint32(4, hi, IS_LITTLE_ENDIAN);
      } else {
        view.setUint32(0, hi, IS_LITTLE_ENDIAN);
        view.setUint32(4, lo, IS_LITTLE_ENDIAN);
      }
      return bytes;
    }
    module.exports = float64ToInt64Bytes;
  }
});

// node_modules/@stdlib/number/float64/base/to-int64-bytes/lib/assign.js
var require_assign3 = __commonJS({
  "node_modules/@stdlib/number/float64/base/to-int64-bytes/lib/assign.js"(exports, module) {
    "use strict";
    var IS_LITTLE_ENDIAN = require_lib47();
    var Uint8Array2 = require_lib42();
    var DataView2 = require_lib56();
    var floor = require_lib6();
    var LOW_MASK = 4294967295 >>> 0;
    var TWO_32 = 4294967296;
    var BYTES = new Uint8Array2(8);
    var VIEW = new DataView2(BYTES.buffer);
    function float64ToInt64Bytes(x, out, stride, offset) {
      var hi;
      var lo;
      var i;
      if (x === 0) {
        for (i = 0; i < BYTES.length; i++) {
          out[offset] = 0;
          offset += stride;
        }
        return out;
      }
      lo = (x & LOW_MASK) >>> 0;
      hi = floor(x / TWO_32);
      if (IS_LITTLE_ENDIAN) {
        VIEW.setUint32(0, lo, IS_LITTLE_ENDIAN);
        VIEW.setUint32(4, hi, IS_LITTLE_ENDIAN);
      } else {
        VIEW.setUint32(0, hi, IS_LITTLE_ENDIAN);
        VIEW.setUint32(4, lo, IS_LITTLE_ENDIAN);
      }
      for (i = 0; i < BYTES.length; i++) {
        out[offset] = BYTES[i];
        offset += stride;
      }
      return out;
    }
    module.exports = float64ToInt64Bytes;
  }
});

// node_modules/@stdlib/number/float64/base/to-int64-bytes/lib/index.js
var require_lib78 = __commonJS({
  "node_modules/@stdlib/number/float64/base/to-int64-bytes/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main70();
    var assign = require_assign3();
    setReadOnly(main, "assign", assign);
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/meta2dataview.polyfill.js
var require_meta2dataview_polyfill = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/meta2dataview.polyfill.js"(exports, module) {
    "use strict";
    var IS_LITTLE_ENDIAN = require_lib47();
    var ArrayBuffer2 = require_lib53();
    var DataView2 = require_lib56();
    var Uint8Array2 = require_lib42();
    var dtypes = require_lib74().enum;
    var orders = require_lib76().enum;
    var modes = require_lib77().enum;
    var float64ToInt64Bytes = require_lib78().assign;
    var DTYPES = dtypes();
    var ORDERS = orders();
    var MODES = modes();
    function meta2dataview() {
      var nbytes;
      var bytes;
      var flgs;
      var len;
      var dt;
      var sh;
      var st;
      var sm;
      var v;
      var m;
      var o;
      var s;
      var N;
      var M;
      var i;
      m = this._mode || "throw";
      sm = this._submode || [m];
      N = this._ndims;
      M = sm.length;
      len = 33 + N * 16 + M;
      v = this.__meta_dataview__;
      if (v && v.byteLength === len) {
        return v;
      }
      v = new DataView2(new ArrayBuffer2(len));
      bytes = new Uint8Array2(v.buffer);
      sh = this._shape;
      st = this._strides;
      dt = this._dtype;
      nbytes = this._bytesPerElement;
      o = 0;
      v.setInt8(o, IS_LITTLE_ENDIAN ? 1 : 0);
      o += 1;
      v.setInt16(o, DTYPES[dt], IS_LITTLE_ENDIAN);
      o += 2;
      float64ToInt64Bytes(N, bytes, 1, o);
      s = N * 8;
      o += 8;
      for (i = 0; i < N; i++) {
        float64ToInt64Bytes(sh[i], bytes, 1, o);
        float64ToInt64Bytes(st[i] * nbytes, bytes, 1, o + s);
        o += 8;
      }
      o += s;
      float64ToInt64Bytes(this._offset * nbytes, bytes, 1, o);
      o += 8;
      v.setInt8(o, ORDERS[this._order]);
      o += 1;
      v.setInt8(o, MODES[m]);
      o += 1;
      float64ToInt64Bytes(M, bytes, 1, o);
      o += 8;
      for (i = 0; i < M; i++) {
        v.setInt8(o, MODES[sm[i]]);
        o += 1;
      }
      flgs = 0 | 0;
      flgs |= this._flags.READONLY ? 4 : 0;
      v.setInt32(o, flgs, IS_LITTLE_ENDIAN);
      this.__meta_dataview__ = v;
      return v;
    }
    module.exports = meta2dataview;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/main.js
var require_main71 = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/main.js"(exports, module) {
    "use strict";
    var hasBigIntSupport = require_lib17();
    var setReadOnly = require_lib5();
    var setReadOnlyAccessor = require_lib18();
    var bytesPerElement = require_lib19();
    var iterationOrder = require_lib20();
    var strides2order = require_lib22();
    var Boolean2 = require_lib15();
    var isColumnMajorContiguous = require_is_column_major_contiguous();
    var isRowMajorContiguous = require_is_row_major_contiguous();
    var isContiguous = require_is_contiguous();
    var copyFlags = require_copy_flags();
    var igetValue = require_iget();
    var isetValue = require_iset();
    var setValue = require_set();
    var getValue = require_get();
    var toJSON = require_tojson();
    var toString = require_tostring3();
    var meta2dataview = require_meta2dataview();
    var meta2dataviewPolyfill = require_meta2dataview_polyfill();
    function ndarray(dtype, buffer, shape, strides, offset, order) {
      var contiguous;
      var nbytes;
      var ord;
      var len;
      var i;
      if (!(this instanceof ndarray)) {
        return new ndarray(dtype, buffer, shape, strides, offset, order);
      }
      len = 1;
      for (i = 0; i < shape.length; i++) {
        len *= shape[i];
      }
      if (buffer.BYTES_PER_ELEMENT) {
        nbytes = buffer.BYTES_PER_ELEMENT * len;
      } else {
        nbytes = null;
      }
      this._byteLength = nbytes;
      this._bytesPerElement = bytesPerElement(dtype);
      this._buffer = buffer;
      this._dtype = dtype;
      this._length = len;
      this._ndims = shape.length;
      this._offset = offset;
      this._order = order;
      this._shape = shape;
      this._strides = strides;
      this._accessors = Boolean2(buffer.get && buffer.set);
      this._iterationOrder = iterationOrder(strides);
      contiguous = isContiguous(len, shape, strides, offset, this._iterationOrder);
      ord = strides2order(strides);
      this._flags = {
        "ROW_MAJOR_CONTIGUOUS": isRowMajorContiguous(ord, contiguous),
        "COLUMN_MAJOR_CONTIGUOUS": isColumnMajorContiguous(ord, contiguous),
        "READONLY": false
      };
      this.__meta_dataview__ = null;
      return this;
    }
    setReadOnly(ndarray, "name", "ndarray");
    setReadOnlyAccessor(ndarray.prototype, "byteLength", function get() {
      return this._byteLength;
    });
    setReadOnlyAccessor(ndarray.prototype, "BYTES_PER_ELEMENT", function get() {
      return this._bytesPerElement;
    });
    setReadOnlyAccessor(ndarray.prototype, "data", function get() {
      return this._buffer;
    });
    setReadOnlyAccessor(ndarray.prototype, "dtype", function get() {
      return this._dtype;
    });
    setReadOnlyAccessor(ndarray.prototype, "flags", function get() {
      return copyFlags(this._flags);
    });
    setReadOnlyAccessor(ndarray.prototype, "length", function get() {
      return this._length;
    });
    setReadOnlyAccessor(ndarray.prototype, "ndims", function get() {
      return this._ndims;
    });
    setReadOnlyAccessor(ndarray.prototype, "offset", function get() {
      return this._offset;
    });
    setReadOnlyAccessor(ndarray.prototype, "order", function get() {
      return this._order;
    });
    setReadOnlyAccessor(ndarray.prototype, "shape", function get() {
      return this._shape.slice();
    });
    setReadOnlyAccessor(ndarray.prototype, "strides", function get() {
      return this._strides.slice();
    });
    setReadOnly(ndarray.prototype, "get", getValue);
    setReadOnly(ndarray.prototype, "iget", igetValue);
    setReadOnly(ndarray.prototype, "set", setValue);
    setReadOnly(ndarray.prototype, "iset", isetValue);
    setReadOnly(ndarray.prototype, "toString", toString);
    setReadOnly(ndarray.prototype, "toJSON", toJSON);
    setReadOnly(ndarray.prototype, "__array_meta_dataview__", hasBigIntSupport() ? meta2dataview : meta2dataviewPolyfill);
    module.exports = ndarray;
  }
});

// node_modules/@stdlib/ndarray/base/ctor/lib/index.js
var require_lib79 = __commonJS({
  "node_modules/@stdlib/ndarray/base/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main71();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-ndarray-like/lib/main.js
var require_main72 = __commonJS({
  "node_modules/@stdlib/assert/is-ndarray-like/lib/main.js"(exports, module) {
    "use strict";
    var ndarray = require_lib79();
    function isndarrayLike(v) {
      return v instanceof ndarray || v !== null && typeof v === "object" && typeof v.data === "object" && typeof v.shape === "object" && typeof v.strides === "object" && typeof v.offset === "number" && typeof v.order === "string" && typeof v.ndims === "number" && typeof v.dtype === "string" && typeof v.length === "number" && typeof v.flags === "object" && typeof v.get === "function" && typeof v.set === "function";
    }
    module.exports = isndarrayLike;
  }
});

// node_modules/@stdlib/assert/is-ndarray-like/lib/index.js
var require_lib80 = __commonJS({
  "node_modules/@stdlib/assert/is-ndarray-like/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main72();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/filled/lib/main.js
var require_main73 = __commonJS({
  "node_modules/@stdlib/array/base/filled/lib/main.js"(exports, module) {
    "use strict";
    function filled(value, len) {
      var arr;
      var i;
      arr = [];
      for (i = 0; i < len; i++) {
        arr.push(value);
      }
      return arr;
    }
    module.exports = filled;
  }
});

// node_modules/@stdlib/array/base/filled/lib/index.js
var require_lib81 = __commonJS({
  "node_modules/@stdlib/array/base/filled/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main73();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/zeros/lib/main.js
var require_main74 = __commonJS({
  "node_modules/@stdlib/array/base/zeros/lib/main.js"(exports, module) {
    "use strict";
    var filled = require_lib81();
    function zeros(len) {
      return filled(0, len);
    }
    module.exports = zeros;
  }
});

// node_modules/@stdlib/array/base/zeros/lib/index.js
var require_lib82 = __commonJS({
  "node_modules/@stdlib/array/base/zeros/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main74();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/assert/is-accessor-array/lib/main.js
var require_main75 = __commonJS({
  "node_modules/@stdlib/array/base/assert/is-accessor-array/lib/main.js"(exports, module) {
    "use strict";
    var TYPE = "function";
    function isAccessorArray(value) {
      return typeof value.get === TYPE && typeof value.set === TYPE;
    }
    module.exports = isAccessorArray;
  }
});

// node_modules/@stdlib/array/base/assert/is-accessor-array/lib/index.js
var require_lib83 = __commonJS({
  "node_modules/@stdlib/array/base/assert/is-accessor-array/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main75();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/accessor-getter/lib/main.js
var require_main76 = __commonJS({
  "node_modules/@stdlib/array/base/accessor-getter/lib/main.js"(exports, module) {
    "use strict";
    var GETTERS = {
      "complex128": getComplex128,
      "complex64": getComplex64,
      "default": getArrayLike
    };
    function getComplex128(arr, idx) {
      return arr.get(idx);
    }
    function getComplex64(arr, idx) {
      return arr.get(idx);
    }
    function getArrayLike(arr, idx) {
      return arr.get(idx);
    }
    function getter(dtype) {
      var f = GETTERS[dtype];
      if (typeof f === "function") {
        return f;
      }
      return GETTERS.default;
    }
    module.exports = getter;
  }
});

// node_modules/@stdlib/array/base/accessor-getter/lib/index.js
var require_lib84 = __commonJS({
  "node_modules/@stdlib/array/base/accessor-getter/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main76();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/accessor-setter/lib/main.js
var require_main77 = __commonJS({
  "node_modules/@stdlib/array/base/accessor-setter/lib/main.js"(exports, module) {
    "use strict";
    var SETTERS = {
      "complex128": setComplex128,
      "complex64": setComplex64,
      "default": setArrayLike
    };
    function setComplex128(arr, idx, value) {
      arr.set(value, idx);
    }
    function setComplex64(arr, idx, value) {
      arr.set(value, idx);
    }
    function setArrayLike(arr, idx, value) {
      arr.set(value, idx);
    }
    function setter(dtype) {
      var f = SETTERS[dtype];
      if (typeof f === "function") {
        return f;
      }
      return SETTERS.default;
    }
    module.exports = setter;
  }
});

// node_modules/@stdlib/array/base/accessor-setter/lib/index.js
var require_lib85 = __commonJS({
  "node_modules/@stdlib/array/base/accessor-setter/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main77();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/getter/lib/main.js
var require_main78 = __commonJS({
  "node_modules/@stdlib/array/base/getter/lib/main.js"(exports, module) {
    "use strict";
    var GETTERS = {
      "float64": getFloat64,
      "float32": getFloat32,
      "int32": getInt32,
      "int16": getInt16,
      "int8": getInt8,
      "uint32": getUint32,
      "uint16": getUint16,
      "uint8": getUint8,
      "uint8c": getUint8c,
      "generic": getGeneric,
      "default": getArrayLike
    };
    function getFloat64(arr, idx) {
      return arr[idx];
    }
    function getFloat32(arr, idx) {
      return arr[idx];
    }
    function getInt32(arr, idx) {
      return arr[idx];
    }
    function getInt16(arr, idx) {
      return arr[idx];
    }
    function getInt8(arr, idx) {
      return arr[idx];
    }
    function getUint32(arr, idx) {
      return arr[idx];
    }
    function getUint16(arr, idx) {
      return arr[idx];
    }
    function getUint8(arr, idx) {
      return arr[idx];
    }
    function getUint8c(arr, idx) {
      return arr[idx];
    }
    function getGeneric(arr, idx) {
      return arr[idx];
    }
    function getArrayLike(arr, idx) {
      return arr[idx];
    }
    function getter(dtype) {
      var f = GETTERS[dtype];
      if (typeof f === "function") {
        return f;
      }
      return GETTERS.default;
    }
    module.exports = getter;
  }
});

// node_modules/@stdlib/array/base/getter/lib/index.js
var require_lib86 = __commonJS({
  "node_modules/@stdlib/array/base/getter/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main78();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/setter/lib/main.js
var require_main79 = __commonJS({
  "node_modules/@stdlib/array/base/setter/lib/main.js"(exports, module) {
    "use strict";
    var SETTERS = {
      "float64": setFloat64,
      "float32": setFloat32,
      "int32": setInt32,
      "int16": setInt16,
      "int8": setInt8,
      "uint32": setUint32,
      "uint16": setUint16,
      "uint8": setUint8,
      "uint8c": setUint8c,
      "generic": setGeneric,
      "default": setArrayLike
    };
    function setFloat64(arr, idx, value) {
      arr[idx] = value;
    }
    function setFloat32(arr, idx, value) {
      arr[idx] = value;
    }
    function setInt32(arr, idx, value) {
      arr[idx] = value;
    }
    function setInt16(arr, idx, value) {
      arr[idx] = value;
    }
    function setInt8(arr, idx, value) {
      arr[idx] = value;
    }
    function setUint32(arr, idx, value) {
      arr[idx] = value;
    }
    function setUint16(arr, idx, value) {
      arr[idx] = value;
    }
    function setUint8(arr, idx, value) {
      arr[idx] = value;
    }
    function setUint8c(arr, idx, value) {
      arr[idx] = value;
    }
    function setGeneric(arr, idx, value) {
      arr[idx] = value;
    }
    function setArrayLike(arr, idx, value) {
      arr[idx] = value;
    }
    function setter(dtype) {
      var f = SETTERS[dtype];
      if (typeof f === "function") {
        return f;
      }
      return SETTERS.default;
    }
    module.exports = setter;
  }
});

// node_modules/@stdlib/array/base/setter/lib/index.js
var require_lib87 = __commonJS({
  "node_modules/@stdlib/array/base/setter/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main79();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/numel/lib/main.js
var require_main80 = __commonJS({
  "node_modules/@stdlib/ndarray/base/numel/lib/main.js"(exports, module) {
    "use strict";
    function numel(shape) {
      var ndims;
      var n;
      var i;
      ndims = shape.length;
      if (ndims === 0) {
        return 0;
      }
      n = 1;
      for (i = 0; i < ndims; i++) {
        n *= shape[i];
      }
      return n;
    }
    module.exports = numel;
  }
});

// node_modules/@stdlib/ndarray/base/numel/lib/index.js
var require_lib88 = __commonJS({
  "node_modules/@stdlib/ndarray/base/numel/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main80();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/dtype/lib/main.js
var require_main81 = __commonJS({
  "node_modules/@stdlib/ndarray/base/dtype/lib/main.js"(exports, module) {
    "use strict";
    function dtype(x) {
      return x.dtype;
    }
    module.exports = dtype;
  }
});

// node_modules/@stdlib/ndarray/base/dtype/lib/index.js
var require_lib89 = __commonJS({
  "node_modules/@stdlib/ndarray/base/dtype/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main81();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/copy-indexed/lib/main.js
var require_main82 = __commonJS({
  "node_modules/@stdlib/array/base/copy-indexed/lib/main.js"(exports, module) {
    "use strict";
    function copy(x) {
      var out;
      var len;
      var i;
      len = x.length;
      out = [];
      for (i = 0; i < len; i++) {
        out.push(x[i]);
      }
      return out;
    }
    module.exports = copy;
  }
});

// node_modules/@stdlib/array/base/copy-indexed/lib/index.js
var require_lib90 = __commonJS({
  "node_modules/@stdlib/array/base/copy-indexed/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main82();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/shape/lib/main.js
var require_main83 = __commonJS({
  "node_modules/@stdlib/ndarray/base/shape/lib/main.js"(exports, module) {
    "use strict";
    var copyIndexed = require_lib90();
    function shape(x, copy) {
      var sh = x.shape;
      if (copy) {
        return copyIndexed(sh);
      }
      return sh;
    }
    module.exports = shape;
  }
});

// node_modules/@stdlib/ndarray/base/shape/lib/index.js
var require_lib91 = __commonJS({
  "node_modules/@stdlib/ndarray/base/shape/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main83();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/shape2strides/lib/main.js
var require_main84 = __commonJS({
  "node_modules/@stdlib/ndarray/base/shape2strides/lib/main.js"(exports, module) {
    "use strict";
    function rowmajor(shape) {
      var ndims;
      var out;
      var s;
      var i;
      ndims = shape.length;
      out = [];
      for (i = 0; i < ndims; i++) {
        out.push(0);
      }
      s = 1;
      for (i = ndims - 1; i >= 0; i--) {
        out[i] = s;
        s *= shape[i];
      }
      return out;
    }
    function columnmajor(shape) {
      var out;
      var s;
      var i;
      out = [];
      s = 1;
      for (i = 0; i < shape.length; i++) {
        out.push(s);
        s *= shape[i];
      }
      return out;
    }
    function shape2strides(shape, order) {
      if (order === "column-major") {
        return columnmajor(shape);
      }
      return rowmajor(shape);
    }
    module.exports = shape2strides;
  }
});

// node_modules/@stdlib/ndarray/base/shape2strides/lib/assign.js
var require_assign4 = __commonJS({
  "node_modules/@stdlib/ndarray/base/shape2strides/lib/assign.js"(exports, module) {
    "use strict";
    function rowmajor(shape, out) {
      var ndims;
      var s;
      var i;
      ndims = shape.length;
      s = 1;
      for (i = ndims - 1; i >= 0; i--) {
        out[i] = s;
        s *= shape[i];
      }
      return out;
    }
    function columnmajor(shape, out) {
      var s;
      var i;
      s = 1;
      for (i = 0; i < shape.length; i++) {
        out[i] = s;
        s *= shape[i];
      }
      return out;
    }
    function shape2strides(shape, order, out) {
      if (order === "column-major") {
        return columnmajor(shape, out);
      }
      return rowmajor(shape, out);
    }
    module.exports = shape2strides;
  }
});

// node_modules/@stdlib/ndarray/base/shape2strides/lib/index.js
var require_lib92 = __commonJS({
  "node_modules/@stdlib/ndarray/base/shape2strides/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main84();
    var assign = require_assign4();
    setReadOnly(main, "assign", assign);
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/strides/lib/main.js
var require_main85 = __commonJS({
  "node_modules/@stdlib/ndarray/base/strides/lib/main.js"(exports, module) {
    "use strict";
    var shape2strides = require_lib92();
    var copyIndexed = require_lib90();
    var ROW_MAJOR = "row-major";
    function strides(x, copy) {
      var ord;
      var sh;
      var st;
      st = x.strides;
      if (typeof st !== "object" || st === null) {
        sh = x.shape;
        if (sh.length === 0) {
          return [0];
        }
        ord = x.order;
        if (typeof ord !== "string") {
          ord = ROW_MAJOR;
        }
        return shape2strides(sh, ord);
      }
      if (copy) {
        return copyIndexed(st);
      }
      return st;
    }
    module.exports = strides;
  }
});

// node_modules/@stdlib/ndarray/base/strides/lib/index.js
var require_lib93 = __commonJS({
  "node_modules/@stdlib/ndarray/base/strides/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main85();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/strides2offset/lib/main.js
var require_main86 = __commonJS({
  "node_modules/@stdlib/ndarray/base/strides2offset/lib/main.js"(exports, module) {
    "use strict";
    function strides2offset(shape, strides) {
      var offset;
      var ndims;
      var i;
      ndims = shape.length;
      offset = 0;
      for (i = 0; i < ndims; i++) {
        if (strides[i] < 0) {
          offset -= strides[i] * (shape[i] - 1);
        }
      }
      return offset;
    }
    module.exports = strides2offset;
  }
});

// node_modules/@stdlib/ndarray/base/strides2offset/lib/index.js
var require_lib94 = __commonJS({
  "node_modules/@stdlib/ndarray/base/strides2offset/lib/index.js"(exports, module) {
    "use strict";
    var strides2offset = require_main86();
    module.exports = strides2offset;
  }
});

// node_modules/@stdlib/ndarray/base/offset/lib/main.js
var require_main87 = __commonJS({
  "node_modules/@stdlib/ndarray/base/offset/lib/main.js"(exports, module) {
    "use strict";
    var strides2offset = require_lib94();
    function offset(x) {
      var st;
      var sh;
      var o;
      o = x.offset;
      if (typeof o === "number") {
        return o;
      }
      sh = x.shape;
      if (sh.length === 0) {
        return 0;
      }
      st = x.strides;
      if (typeof st !== "object" || st === null) {
        return 0;
      }
      return strides2offset(sh, st);
    }
    module.exports = offset;
  }
});

// node_modules/@stdlib/ndarray/base/offset/lib/index.js
var require_lib95 = __commonJS({
  "node_modules/@stdlib/ndarray/base/offset/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main87();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/order/lib/main.js
var require_main88 = __commonJS({
  "node_modules/@stdlib/ndarray/base/order/lib/main.js"(exports, module) {
    "use strict";
    var strides2order = require_lib22();
    var ROW_MAJOR = "row-major";
    var COLUMN_MAJOR = "column-major";
    function order(x) {
      var st;
      var o;
      o = x.order;
      if (typeof o === "string") {
        return o;
      }
      st = x.strides;
      if (typeof st !== "object" || st === null) {
        return ROW_MAJOR;
      }
      o = strides2order(st);
      if (o === 1 || o === 3) {
        return ROW_MAJOR;
      }
      if (o === 2) {
        return COLUMN_MAJOR;
      }
      if (x.shape.length === 0) {
        return ROW_MAJOR;
      }
      return null;
    }
    module.exports = order;
  }
});

// node_modules/@stdlib/ndarray/base/order/lib/index.js
var require_lib96 = __commonJS({
  "node_modules/@stdlib/ndarray/base/order/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main88();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/data-buffer/lib/main.js
var require_main89 = __commonJS({
  "node_modules/@stdlib/ndarray/base/data-buffer/lib/main.js"(exports, module) {
    "use strict";
    function data(x) {
      return x.data;
    }
    module.exports = data;
  }
});

// node_modules/@stdlib/ndarray/base/data-buffer/lib/index.js
var require_lib97 = __commonJS({
  "node_modules/@stdlib/ndarray/base/data-buffer/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main89();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/ndarraylike2object/lib/main.js
var require_main90 = __commonJS({
  "node_modules/@stdlib/ndarray/base/ndarraylike2object/lib/main.js"(exports, module) {
    "use strict";
    var isAccessorArray = require_lib83();
    var accessorGetter = require_lib84();
    var accessorSetter = require_lib85();
    var getter = require_lib86();
    var setter = require_lib87();
    var numel = require_lib88();
    var getDType = require_lib89();
    var getShape = require_lib91();
    var getStrides = require_lib93();
    var getOffset = require_lib95();
    var getOrder = require_lib96();
    var getData = require_lib97();
    function ndarraylike2object(x) {
      var xbuf;
      var bool;
      var sh;
      var dt;
      xbuf = getData(x);
      sh = getShape(x, true);
      dt = getDType(x);
      bool = isAccessorArray(xbuf);
      return {
        "ref": x,
        "dtype": dt,
        "data": xbuf,
        "length": numel(sh),
        "shape": sh,
        "strides": getStrides(x, true),
        "offset": getOffset(x),
        "order": getOrder(x),
        "accessorProtocol": bool,
        "accessors": bool ? [accessorGetter(dt), accessorSetter(dt)] : [getter(dt), setter(dt)]
      };
    }
    module.exports = ndarraylike2object;
  }
});

// node_modules/@stdlib/ndarray/base/ndarraylike2object/lib/index.js
var require_lib98 = __commonJS({
  "node_modules/@stdlib/ndarray/base/ndarraylike2object/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main90();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/dtype/lib/ctor2dtype.js
var require_ctor2dtype = __commonJS({
  "node_modules/@stdlib/array/dtype/lib/ctor2dtype.js"(exports, module) {
    "use strict";
    var ctor2dtypes = {
      "Float32Array": "float32",
      "Float64Array": "float64",
      "Array": "generic",
      "Int16Array": "int16",
      "Int32Array": "int32",
      "Int8Array": "int8",
      "Uint16Array": "uint16",
      "Uint32Array": "uint32",
      "Uint8Array": "uint8",
      "Uint8ClampedArray": "uint8c",
      "Complex64Array": "complex64",
      "Complex128Array": "complex128",
      "BooleanArray": "bool"
    };
    module.exports = ctor2dtypes;
  }
});

// node_modules/@stdlib/assert/is-float32array/lib/main.js
var require_main91 = __commonJS({
  "node_modules/@stdlib/assert/is-float32array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasFloat32Array = typeof Float32Array === "function";
    function isFloat32Array(value) {
      return hasFloat32Array && value instanceof Float32Array || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Float32Array]";
    }
    module.exports = isFloat32Array;
  }
});

// node_modules/@stdlib/assert/is-float32array/lib/index.js
var require_lib99 = __commonJS({
  "node_modules/@stdlib/assert/is-float32array/lib/index.js"(exports, module) {
    "use strict";
    var isFloat32Array = require_main91();
    module.exports = isFloat32Array;
  }
});

// node_modules/@stdlib/assert/has-float32array-support/lib/float32array.js
var require_float32array = __commonJS({
  "node_modules/@stdlib/assert/has-float32array-support/lib/float32array.js"(exports, module) {
    "use strict";
    var main = typeof Float32Array === "function" ? Float32Array : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-float32array-support/lib/main.js
var require_main92 = __commonJS({
  "node_modules/@stdlib/assert/has-float32array-support/lib/main.js"(exports, module) {
    "use strict";
    var isFloat32Array = require_lib99();
    var PINF = require_lib63();
    var GlobalFloat32Array = require_float32array();
    function hasFloat32ArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalFloat32Array !== "function") {
        return false;
      }
      try {
        arr = new GlobalFloat32Array([1, 3.14, -3.14, 5e40]);
        bool = isFloat32Array(arr) && arr[0] === 1 && arr[1] === 3.140000104904175 && arr[2] === -3.140000104904175 && arr[3] === PINF;
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasFloat32ArraySupport;
  }
});

// node_modules/@stdlib/assert/has-float32array-support/lib/index.js
var require_lib100 = __commonJS({
  "node_modules/@stdlib/assert/has-float32array-support/lib/index.js"(exports, module) {
    "use strict";
    var hasFloat32ArraySupport = require_main92();
    module.exports = hasFloat32ArraySupport;
  }
});

// node_modules/@stdlib/array/float32/lib/main.js
var require_main93 = __commonJS({
  "node_modules/@stdlib/array/float32/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Float32Array === "function" ? Float32Array : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/float32/lib/polyfill.js
var require_polyfill11 = __commonJS({
  "node_modules/@stdlib/array/float32/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/float32/lib/index.js
var require_lib101 = __commonJS({
  "node_modules/@stdlib/array/float32/lib/index.js"(exports, module) {
    "use strict";
    var hasFloat32ArraySupport = require_lib100();
    var builtin = require_main93();
    var polyfill = require_polyfill11();
    var ctor;
    if (hasFloat32ArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/assert/is-uint32array/lib/main.js
var require_main94 = __commonJS({
  "node_modules/@stdlib/assert/is-uint32array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasUint32Array = typeof Uint32Array === "function";
    function isUint32Array(value) {
      return hasUint32Array && value instanceof Uint32Array || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Uint32Array]";
    }
    module.exports = isUint32Array;
  }
});

// node_modules/@stdlib/assert/is-uint32array/lib/index.js
var require_lib102 = __commonJS({
  "node_modules/@stdlib/assert/is-uint32array/lib/index.js"(exports, module) {
    "use strict";
    var isUint32Array = require_main94();
    module.exports = isUint32Array;
  }
});

// node_modules/@stdlib/assert/has-uint32array-support/lib/uint32array.js
var require_uint32array = __commonJS({
  "node_modules/@stdlib/assert/has-uint32array-support/lib/uint32array.js"(exports, module) {
    "use strict";
    var main = typeof Uint32Array === "function" ? Uint32Array : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-uint32array-support/lib/main.js
var require_main95 = __commonJS({
  "node_modules/@stdlib/assert/has-uint32array-support/lib/main.js"(exports, module) {
    "use strict";
    var isUint32Array = require_lib102();
    var UINT32_MAX = require_lib67();
    var GlobalUint32Array = require_uint32array();
    function hasUint32ArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalUint32Array !== "function") {
        return false;
      }
      try {
        arr = [1, 3.14, -3.14, UINT32_MAX + 1, UINT32_MAX + 2];
        arr = new GlobalUint32Array(arr);
        bool = isUint32Array(arr) && arr[0] === 1 && arr[1] === 3 && // truncation
        arr[2] === UINT32_MAX - 2 && // truncation and wrap around
        arr[3] === 0 && // wrap around
        arr[4] === 1;
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasUint32ArraySupport;
  }
});

// node_modules/@stdlib/assert/has-uint32array-support/lib/index.js
var require_lib103 = __commonJS({
  "node_modules/@stdlib/assert/has-uint32array-support/lib/index.js"(exports, module) {
    "use strict";
    var hasUint32ArraySupport = require_main95();
    module.exports = hasUint32ArraySupport;
  }
});

// node_modules/@stdlib/array/uint32/lib/main.js
var require_main96 = __commonJS({
  "node_modules/@stdlib/array/uint32/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Uint32Array === "function" ? Uint32Array : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/uint32/lib/polyfill.js
var require_polyfill12 = __commonJS({
  "node_modules/@stdlib/array/uint32/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/uint32/lib/index.js
var require_lib104 = __commonJS({
  "node_modules/@stdlib/array/uint32/lib/index.js"(exports, module) {
    "use strict";
    var hasUint32ArraySupport = require_lib103();
    var builtin = require_main96();
    var polyfill = require_polyfill12();
    var ctor;
    if (hasUint32ArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/assert/is-int32array/lib/main.js
var require_main97 = __commonJS({
  "node_modules/@stdlib/assert/is-int32array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasInt32Array = typeof Int32Array === "function";
    function isInt32Array(value) {
      return hasInt32Array && value instanceof Int32Array || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Int32Array]";
    }
    module.exports = isInt32Array;
  }
});

// node_modules/@stdlib/assert/is-int32array/lib/index.js
var require_lib105 = __commonJS({
  "node_modules/@stdlib/assert/is-int32array/lib/index.js"(exports, module) {
    "use strict";
    var isInt32Array = require_main97();
    module.exports = isInt32Array;
  }
});

// node_modules/@stdlib/constants/int32/max/lib/index.js
var require_lib106 = __commonJS({
  "node_modules/@stdlib/constants/int32/max/lib/index.js"(exports, module) {
    "use strict";
    var INT32_MAX = 2147483647 | 0;
    module.exports = INT32_MAX;
  }
});

// node_modules/@stdlib/constants/int32/min/lib/index.js
var require_lib107 = __commonJS({
  "node_modules/@stdlib/constants/int32/min/lib/index.js"(exports, module) {
    "use strict";
    var INT32_MIN = -2147483648 | 0;
    module.exports = INT32_MIN;
  }
});

// node_modules/@stdlib/assert/has-int32array-support/lib/int32array.js
var require_int32array = __commonJS({
  "node_modules/@stdlib/assert/has-int32array-support/lib/int32array.js"(exports, module) {
    "use strict";
    var main = typeof Int32Array === "function" ? Int32Array : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-int32array-support/lib/main.js
var require_main98 = __commonJS({
  "node_modules/@stdlib/assert/has-int32array-support/lib/main.js"(exports, module) {
    "use strict";
    var isInt32Array = require_lib105();
    var INT32_MAX = require_lib106();
    var INT32_MIN = require_lib107();
    var GlobalInt32Array = require_int32array();
    function hasInt32ArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalInt32Array !== "function") {
        return false;
      }
      try {
        arr = new GlobalInt32Array([1, 3.14, -3.14, INT32_MAX + 1]);
        bool = isInt32Array(arr) && arr[0] === 1 && arr[1] === 3 && // truncation
        arr[2] === -3 && // truncation
        arr[3] === INT32_MIN;
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasInt32ArraySupport;
  }
});

// node_modules/@stdlib/assert/has-int32array-support/lib/index.js
var require_lib108 = __commonJS({
  "node_modules/@stdlib/assert/has-int32array-support/lib/index.js"(exports, module) {
    "use strict";
    var hasInt32ArraySupport = require_main98();
    module.exports = hasInt32ArraySupport;
  }
});

// node_modules/@stdlib/array/int32/lib/main.js
var require_main99 = __commonJS({
  "node_modules/@stdlib/array/int32/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Int32Array === "function" ? Int32Array : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/int32/lib/polyfill.js
var require_polyfill13 = __commonJS({
  "node_modules/@stdlib/array/int32/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/int32/lib/index.js
var require_lib109 = __commonJS({
  "node_modules/@stdlib/array/int32/lib/index.js"(exports, module) {
    "use strict";
    var hasInt32ArraySupport = require_lib108();
    var builtin = require_main99();
    var polyfill = require_polyfill13();
    var ctor;
    if (hasInt32ArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/assert/is-int16array/lib/main.js
var require_main100 = __commonJS({
  "node_modules/@stdlib/assert/is-int16array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasInt16Array = typeof Int16Array === "function";
    function isInt16Array(value) {
      return hasInt16Array && value instanceof Int16Array || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Int16Array]";
    }
    module.exports = isInt16Array;
  }
});

// node_modules/@stdlib/assert/is-int16array/lib/index.js
var require_lib110 = __commonJS({
  "node_modules/@stdlib/assert/is-int16array/lib/index.js"(exports, module) {
    "use strict";
    var isInt16Array = require_main100();
    module.exports = isInt16Array;
  }
});

// node_modules/@stdlib/constants/int16/max/lib/index.js
var require_lib111 = __commonJS({
  "node_modules/@stdlib/constants/int16/max/lib/index.js"(exports, module) {
    "use strict";
    var INT16_MAX = 32767 | 0;
    module.exports = INT16_MAX;
  }
});

// node_modules/@stdlib/constants/int16/min/lib/index.js
var require_lib112 = __commonJS({
  "node_modules/@stdlib/constants/int16/min/lib/index.js"(exports, module) {
    "use strict";
    var INT16_MIN = -32768 | 0;
    module.exports = INT16_MIN;
  }
});

// node_modules/@stdlib/assert/has-int16array-support/lib/int16array.js
var require_int16array = __commonJS({
  "node_modules/@stdlib/assert/has-int16array-support/lib/int16array.js"(exports, module) {
    "use strict";
    var main = typeof Int16Array === "function" ? Int16Array : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-int16array-support/lib/main.js
var require_main101 = __commonJS({
  "node_modules/@stdlib/assert/has-int16array-support/lib/main.js"(exports, module) {
    "use strict";
    var isInt16Array = require_lib110();
    var INT16_MAX = require_lib111();
    var INT16_MIN = require_lib112();
    var GlobalInt16Array = require_int16array();
    function hasInt16ArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalInt16Array !== "function") {
        return false;
      }
      try {
        arr = new GlobalInt16Array([1, 3.14, -3.14, INT16_MAX + 1]);
        bool = isInt16Array(arr) && arr[0] === 1 && arr[1] === 3 && // truncation
        arr[2] === -3 && // truncation
        arr[3] === INT16_MIN;
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasInt16ArraySupport;
  }
});

// node_modules/@stdlib/assert/has-int16array-support/lib/index.js
var require_lib113 = __commonJS({
  "node_modules/@stdlib/assert/has-int16array-support/lib/index.js"(exports, module) {
    "use strict";
    var hasInt16ArraySupport = require_main101();
    module.exports = hasInt16ArraySupport;
  }
});

// node_modules/@stdlib/array/int16/lib/main.js
var require_main102 = __commonJS({
  "node_modules/@stdlib/array/int16/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Int16Array === "function" ? Int16Array : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/int16/lib/polyfill.js
var require_polyfill14 = __commonJS({
  "node_modules/@stdlib/array/int16/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/int16/lib/index.js
var require_lib114 = __commonJS({
  "node_modules/@stdlib/array/int16/lib/index.js"(exports, module) {
    "use strict";
    var hasInt16ArraySupport = require_lib113();
    var builtin = require_main102();
    var polyfill = require_polyfill14();
    var ctor;
    if (hasInt16ArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/assert/is-uint8clampedarray/lib/main.js
var require_main103 = __commonJS({
  "node_modules/@stdlib/assert/is-uint8clampedarray/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasUint8ClampedArray = typeof Uint8ClampedArray === "function";
    function isUint8ClampedArray(value) {
      return hasUint8ClampedArray && value instanceof Uint8ClampedArray || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Uint8ClampedArray]";
    }
    module.exports = isUint8ClampedArray;
  }
});

// node_modules/@stdlib/assert/is-uint8clampedarray/lib/index.js
var require_lib115 = __commonJS({
  "node_modules/@stdlib/assert/is-uint8clampedarray/lib/index.js"(exports, module) {
    "use strict";
    var isUint8ClampedArray = require_main103();
    module.exports = isUint8ClampedArray;
  }
});

// node_modules/@stdlib/assert/has-uint8clampedarray-support/lib/uint8clampedarray.js
var require_uint8clampedarray = __commonJS({
  "node_modules/@stdlib/assert/has-uint8clampedarray-support/lib/uint8clampedarray.js"(exports, module) {
    "use strict";
    var main = typeof Uint8ClampedArray === "function" ? Uint8ClampedArray : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-uint8clampedarray-support/lib/main.js
var require_main104 = __commonJS({
  "node_modules/@stdlib/assert/has-uint8clampedarray-support/lib/main.js"(exports, module) {
    "use strict";
    var isUint8ClampedArray = require_lib115();
    var GlobalUint8ClampedArray = require_uint8clampedarray();
    function hasUint8ClampedArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalUint8ClampedArray !== "function") {
        return false;
      }
      try {
        arr = new GlobalUint8ClampedArray([-1, 0, 1, 3.14, 4.99, 255, 256]);
        bool = isUint8ClampedArray(arr) && arr[0] === 0 && // clamped
        arr[1] === 0 && arr[2] === 1 && arr[3] === 3 && // round to nearest
        arr[4] === 5 && // round to nearest
        arr[5] === 255 && arr[6] === 255;
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasUint8ClampedArraySupport;
  }
});

// node_modules/@stdlib/assert/has-uint8clampedarray-support/lib/index.js
var require_lib116 = __commonJS({
  "node_modules/@stdlib/assert/has-uint8clampedarray-support/lib/index.js"(exports, module) {
    "use strict";
    var hasUint8ClampedArraySupport = require_main104();
    module.exports = hasUint8ClampedArraySupport;
  }
});

// node_modules/@stdlib/array/uint8c/lib/main.js
var require_main105 = __commonJS({
  "node_modules/@stdlib/array/uint8c/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Uint8ClampedArray === "function" ? Uint8ClampedArray : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/uint8c/lib/polyfill.js
var require_polyfill15 = __commonJS({
  "node_modules/@stdlib/array/uint8c/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/uint8c/lib/index.js
var require_lib117 = __commonJS({
  "node_modules/@stdlib/array/uint8c/lib/index.js"(exports, module) {
    "use strict";
    var hasUint8ClampedArraySupport = require_lib116();
    var builtin = require_main105();
    var polyfill = require_polyfill15();
    var ctor;
    if (hasUint8ClampedArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/assert/is-int8array/lib/main.js
var require_main106 = __commonJS({
  "node_modules/@stdlib/assert/is-int8array/lib/main.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var hasInt8Array = typeof Int8Array === "function";
    function isInt8Array(value) {
      return hasInt8Array && value instanceof Int8Array || // eslint-disable-line stdlib/require-globals
      nativeClass(value) === "[object Int8Array]";
    }
    module.exports = isInt8Array;
  }
});

// node_modules/@stdlib/assert/is-int8array/lib/index.js
var require_lib118 = __commonJS({
  "node_modules/@stdlib/assert/is-int8array/lib/index.js"(exports, module) {
    "use strict";
    var isInt8Array = require_main106();
    module.exports = isInt8Array;
  }
});

// node_modules/@stdlib/constants/int8/max/lib/index.js
var require_lib119 = __commonJS({
  "node_modules/@stdlib/constants/int8/max/lib/index.js"(exports, module) {
    "use strict";
    var INT8_MAX = 127 | 0;
    module.exports = INT8_MAX;
  }
});

// node_modules/@stdlib/constants/int8/min/lib/index.js
var require_lib120 = __commonJS({
  "node_modules/@stdlib/constants/int8/min/lib/index.js"(exports, module) {
    "use strict";
    var INT8_MIN = -128 | 0;
    module.exports = INT8_MIN;
  }
});

// node_modules/@stdlib/assert/has-int8array-support/lib/int8array.js
var require_int8array = __commonJS({
  "node_modules/@stdlib/assert/has-int8array-support/lib/int8array.js"(exports, module) {
    "use strict";
    var main = typeof Int8Array === "function" ? Int8Array : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-int8array-support/lib/main.js
var require_main107 = __commonJS({
  "node_modules/@stdlib/assert/has-int8array-support/lib/main.js"(exports, module) {
    "use strict";
    var isInt8Array = require_lib118();
    var INT8_MAX = require_lib119();
    var INT8_MIN = require_lib120();
    var GlobalInt8Array = require_int8array();
    function hasInt8ArraySupport() {
      var bool;
      var arr;
      if (typeof GlobalInt8Array !== "function") {
        return false;
      }
      try {
        arr = new GlobalInt8Array([1, 3.14, -3.14, INT8_MAX + 1]);
        bool = isInt8Array(arr) && arr[0] === 1 && arr[1] === 3 && // truncation
        arr[2] === -3 && // truncation
        arr[3] === INT8_MIN;
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasInt8ArraySupport;
  }
});

// node_modules/@stdlib/assert/has-int8array-support/lib/index.js
var require_lib121 = __commonJS({
  "node_modules/@stdlib/assert/has-int8array-support/lib/index.js"(exports, module) {
    "use strict";
    var hasInt8ArraySupport = require_main107();
    module.exports = hasInt8ArraySupport;
  }
});

// node_modules/@stdlib/array/int8/lib/main.js
var require_main108 = __commonJS({
  "node_modules/@stdlib/array/int8/lib/main.js"(exports, module) {
    "use strict";
    var ctor = typeof Int8Array === "function" ? Int8Array : void 0;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/array/int8/lib/polyfill.js
var require_polyfill16 = __commonJS({
  "node_modules/@stdlib/array/int8/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/array/int8/lib/index.js
var require_lib122 = __commonJS({
  "node_modules/@stdlib/array/int8/lib/index.js"(exports, module) {
    "use strict";
    var hasInt8ArraySupport = require_lib121();
    var builtin = require_main108();
    var polyfill = require_polyfill16();
    var ctor;
    if (hasInt8ArraySupport()) {
      ctor = builtin;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/assert/is-nonnegative-integer/lib/primitive.js
var require_primitive6 = __commonJS({
  "node_modules/@stdlib/assert/is-nonnegative-integer/lib/primitive.js"(exports, module) {
    "use strict";
    var isInteger = require_lib65().isPrimitive;
    function isNonNegativeInteger(value) {
      return isInteger(value) && value >= 0;
    }
    module.exports = isNonNegativeInteger;
  }
});

// node_modules/@stdlib/assert/is-nonnegative-integer/lib/object.js
var require_object6 = __commonJS({
  "node_modules/@stdlib/assert/is-nonnegative-integer/lib/object.js"(exports, module) {
    "use strict";
    var isInteger = require_lib65().isObject;
    function isNonNegativeInteger(value) {
      return isInteger(value) && value.valueOf() >= 0;
    }
    module.exports = isNonNegativeInteger;
  }
});

// node_modules/@stdlib/assert/is-nonnegative-integer/lib/main.js
var require_main109 = __commonJS({
  "node_modules/@stdlib/assert/is-nonnegative-integer/lib/main.js"(exports, module) {
    "use strict";
    var isPrimitive = require_primitive6();
    var isObject = require_object6();
    function isNonNegativeInteger(value) {
      return isPrimitive(value) || isObject(value);
    }
    module.exports = isNonNegativeInteger;
  }
});

// node_modules/@stdlib/assert/is-nonnegative-integer/lib/index.js
var require_lib123 = __commonJS({
  "node_modules/@stdlib/assert/is-nonnegative-integer/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main109();
    var isPrimitive = require_primitive6();
    var isObject = require_object6();
    setReadOnly(main, "isPrimitive", isPrimitive);
    setReadOnly(main, "isObject", isObject);
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-object/lib/main.js
var require_main110 = __commonJS({
  "node_modules/@stdlib/assert/is-object/lib/main.js"(exports, module) {
    "use strict";
    var isArray = require_lib29();
    function isObject(value) {
      return typeof value === "object" && value !== null && !isArray(value);
    }
    module.exports = isObject;
  }
});

// node_modules/@stdlib/assert/is-object/lib/index.js
var require_lib124 = __commonJS({
  "node_modules/@stdlib/assert/is-object/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main110();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-string-array/lib/index.js
var require_lib125 = __commonJS({
  "node_modules/@stdlib/assert/is-string-array/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var arrayfun = require_lib30();
    var isString = require_lib26();
    var isPrimitiveArray = arrayfun(isString.isPrimitive);
    var isObjectArray = arrayfun(isString.isObject);
    var isStringArray = arrayfun(isString);
    setReadOnly(isStringArray, "primitives", isPrimitiveArray);
    setReadOnly(isStringArray, "objects", isObjectArray);
    module.exports = isStringArray;
  }
});

// node_modules/@stdlib/complex/float64/ctor/lib/tostring.js
var require_tostring5 = __commonJS({
  "node_modules/@stdlib/complex/float64/ctor/lib/tostring.js"(exports, module) {
    "use strict";
    function toString() {
      var str = "" + this.re;
      if (this.im < 0) {
        str += " - " + -this.im;
      } else {
        str += " + " + this.im;
      }
      str += "i";
      return str;
    }
    module.exports = toString;
  }
});

// node_modules/@stdlib/complex/float64/ctor/lib/tojson.js
var require_tojson2 = __commonJS({
  "node_modules/@stdlib/complex/float64/ctor/lib/tojson.js"(exports, module) {
    "use strict";
    function toJSON() {
      var out = {};
      out.type = "Complex128";
      out.re = this.re;
      out.im = this.im;
      return out;
    }
    module.exports = toJSON;
  }
});

// node_modules/@stdlib/complex/float64/ctor/lib/main.js
var require_main111 = __commonJS({
  "node_modules/@stdlib/complex/float64/ctor/lib/main.js"(exports, module) {
    "use strict";
    var isNumber = require_lib60().isPrimitive;
    var defineProperty = require_lib4();
    var setReadOnly = require_lib5();
    var format = require_lib3();
    var toStr = require_tostring5();
    var toJSON = require_tojson2();
    function Complex128(real, imag) {
      if (!(this instanceof Complex128)) {
        throw new TypeError("invalid invocation. Constructor must be called with the `new` keyword.");
      }
      if (!isNumber(real)) {
        throw new TypeError(format("invalid argument. Real component must be a number. Value: `%s`.", real));
      }
      if (!isNumber(imag)) {
        throw new TypeError(format("invalid argument. Imaginary component must be a number. Value: `%s`.", imag));
      }
      defineProperty(this, "re", {
        "configurable": false,
        "enumerable": true,
        "writable": false,
        "value": real
      });
      defineProperty(this, "im", {
        "configurable": false,
        "enumerable": true,
        "writable": false,
        "value": imag
      });
      return this;
    }
    setReadOnly(Complex128, "BYTES_PER_ELEMENT", 8);
    setReadOnly(Complex128.prototype, "BYTES_PER_ELEMENT", 8);
    setReadOnly(Complex128.prototype, "byteLength", 16);
    setReadOnly(Complex128.prototype, "toString", toStr);
    setReadOnly(Complex128.prototype, "toJSON", toJSON);
    module.exports = Complex128;
  }
});

// node_modules/@stdlib/complex/float64/ctor/lib/index.js
var require_lib126 = __commonJS({
  "node_modules/@stdlib/complex/float64/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main111();
    module.exports = main;
  }
});

// node_modules/@stdlib/number/float64/base/to-float32/lib/main.js
var require_main112 = __commonJS({
  "node_modules/@stdlib/number/float64/base/to-float32/lib/main.js"(exports, module) {
    "use strict";
    var fround = typeof Math.fround === "function" ? Math.fround : null;
    module.exports = fround;
  }
});

// node_modules/@stdlib/number/float64/base/to-float32/lib/polyfill.js
var require_polyfill17 = __commonJS({
  "node_modules/@stdlib/number/float64/base/to-float32/lib/polyfill.js"(exports, module) {
    "use strict";
    var Float32Array2 = require_lib101();
    var FLOAT32_VIEW = new Float32Array2(1);
    function float64ToFloat32(x) {
      FLOAT32_VIEW[0] = x;
      return FLOAT32_VIEW[0];
    }
    module.exports = float64ToFloat32;
  }
});

// node_modules/@stdlib/number/float64/base/to-float32/lib/index.js
var require_lib127 = __commonJS({
  "node_modules/@stdlib/number/float64/base/to-float32/lib/index.js"(exports, module) {
    "use strict";
    var builtin = require_main112();
    var polyfill = require_polyfill17();
    var float64ToFloat32;
    if (typeof builtin === "function") {
      float64ToFloat32 = builtin;
    } else {
      float64ToFloat32 = polyfill;
    }
    module.exports = float64ToFloat32;
  }
});

// node_modules/@stdlib/complex/float32/ctor/lib/tostring.js
var require_tostring6 = __commonJS({
  "node_modules/@stdlib/complex/float32/ctor/lib/tostring.js"(exports, module) {
    "use strict";
    function toString() {
      var str = "" + this.re;
      if (this.im < 0) {
        str += " - " + -this.im;
      } else {
        str += " + " + this.im;
      }
      str += "i";
      return str;
    }
    module.exports = toString;
  }
});

// node_modules/@stdlib/complex/float32/ctor/lib/tojson.js
var require_tojson3 = __commonJS({
  "node_modules/@stdlib/complex/float32/ctor/lib/tojson.js"(exports, module) {
    "use strict";
    function toJSON() {
      var out = {};
      out.type = "Complex64";
      out.re = this.re;
      out.im = this.im;
      return out;
    }
    module.exports = toJSON;
  }
});

// node_modules/@stdlib/complex/float32/ctor/lib/main.js
var require_main113 = __commonJS({
  "node_modules/@stdlib/complex/float32/ctor/lib/main.js"(exports, module) {
    "use strict";
    var isNumber = require_lib60().isPrimitive;
    var defineProperty = require_lib4();
    var setReadOnly = require_lib5();
    var float64ToFloat32 = require_lib127();
    var format = require_lib3();
    var toStr = require_tostring6();
    var toJSON = require_tojson3();
    function Complex64(real, imag) {
      if (!(this instanceof Complex64)) {
        throw new TypeError("invalid invocation. Constructor must be called with the `new` keyword.");
      }
      if (!isNumber(real)) {
        throw new TypeError(format("invalid argument. Real component must be a number. Value: `%s`.", real));
      }
      if (!isNumber(imag)) {
        throw new TypeError(format("invalid argument. Imaginary component must be a number. Value: `%s`.", imag));
      }
      defineProperty(this, "re", {
        "configurable": false,
        "enumerable": true,
        "writable": false,
        "value": float64ToFloat32(real)
      });
      defineProperty(this, "im", {
        "configurable": false,
        "enumerable": true,
        "writable": false,
        "value": float64ToFloat32(imag)
      });
      return this;
    }
    setReadOnly(Complex64, "BYTES_PER_ELEMENT", 4);
    setReadOnly(Complex64.prototype, "BYTES_PER_ELEMENT", 4);
    setReadOnly(Complex64.prototype, "byteLength", 8);
    setReadOnly(Complex64.prototype, "toString", toStr);
    setReadOnly(Complex64.prototype, "toJSON", toJSON);
    module.exports = Complex64;
  }
});

// node_modules/@stdlib/complex/float32/ctor/lib/index.js
var require_lib128 = __commonJS({
  "node_modules/@stdlib/complex/float32/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main113();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-complex-like/lib/main.js
var require_main114 = __commonJS({
  "node_modules/@stdlib/assert/is-complex-like/lib/main.js"(exports, module) {
    "use strict";
    var Complex128 = require_lib126();
    var Complex64 = require_lib128();
    function isComplexLike(value) {
      if (value instanceof Complex128 || value instanceof Complex64) {
        return true;
      }
      return typeof value === "object" && value !== null && typeof value.re === "number" && typeof value.im === "number";
    }
    module.exports = isComplexLike;
  }
});

// node_modules/@stdlib/assert/is-complex-like/lib/index.js
var require_lib129 = __commonJS({
  "node_modules/@stdlib/assert/is-complex-like/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main114();
    module.exports = main;
  }
});

// node_modules/@stdlib/math/base/assert/is-even/lib/main.js
var require_main115 = __commonJS({
  "node_modules/@stdlib/math/base/assert/is-even/lib/main.js"(exports, module) {
    "use strict";
    var isInteger = require_lib7();
    function isEven(x) {
      return isInteger(x / 2);
    }
    module.exports = isEven;
  }
});

// node_modules/@stdlib/math/base/assert/is-even/lib/index.js
var require_lib130 = __commonJS({
  "node_modules/@stdlib/math/base/assert/is-even/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main115();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/assert/is-complex64array/lib/main.js
var require_main116 = __commonJS({
  "node_modules/@stdlib/array/base/assert/is-complex64array/lib/main.js"(exports, module) {
    "use strict";
    var BYTES_PER_ELEMENT = 8;
    function isComplex64Array(value) {
      return typeof value === "object" && value !== null && value.constructor.name === "Complex64Array" && value.BYTES_PER_ELEMENT === BYTES_PER_ELEMENT;
    }
    module.exports = isComplex64Array;
  }
});

// node_modules/@stdlib/array/base/assert/is-complex64array/lib/index.js
var require_lib131 = __commonJS({
  "node_modules/@stdlib/array/base/assert/is-complex64array/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main116();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/assert/is-complex128array/lib/main.js
var require_main117 = __commonJS({
  "node_modules/@stdlib/array/base/assert/is-complex128array/lib/main.js"(exports, module) {
    "use strict";
    var BYTES_PER_ELEMENT = 16;
    function isComplex128Array(value) {
      return typeof value === "object" && value !== null && value.constructor.name === "Complex128Array" && value.BYTES_PER_ELEMENT === BYTES_PER_ELEMENT;
    }
    module.exports = isComplex128Array;
  }
});

// node_modules/@stdlib/array/base/assert/is-complex128array/lib/index.js
var require_lib132 = __commonJS({
  "node_modules/@stdlib/array/base/assert/is-complex128array/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main117();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-iterator-symbol-support/lib/main.js
var require_main118 = __commonJS({
  "node_modules/@stdlib/assert/has-iterator-symbol-support/lib/main.js"(exports, module) {
    "use strict";
    var hasOwnProp = require_lib12();
    var Symbol2 = require_lib13();
    function hasIteratorSymbolSupport() {
      return typeof Symbol2 === "function" && typeof Symbol2("foo") === "symbol" && hasOwnProp(Symbol2, "iterator") && typeof Symbol2.iterator === "symbol";
    }
    module.exports = hasIteratorSymbolSupport;
  }
});

// node_modules/@stdlib/assert/has-iterator-symbol-support/lib/index.js
var require_lib133 = __commonJS({
  "node_modules/@stdlib/assert/has-iterator-symbol-support/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main118();
    module.exports = main;
  }
});

// node_modules/@stdlib/symbol/iterator/lib/main.js
var require_main119 = __commonJS({
  "node_modules/@stdlib/symbol/iterator/lib/main.js"(exports, module) {
    "use strict";
    var hasIteratorSymbolSupport = require_lib133();
    var IteratorSymbol = hasIteratorSymbolSupport() ? Symbol.iterator : null;
    module.exports = IteratorSymbol;
  }
});

// node_modules/@stdlib/symbol/iterator/lib/index.js
var require_lib134 = __commonJS({
  "node_modules/@stdlib/symbol/iterator/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main119();
    module.exports = main;
  }
});

// node_modules/@stdlib/complex/float32/real/lib/main.js
var require_main120 = __commonJS({
  "node_modules/@stdlib/complex/float32/real/lib/main.js"(exports, module) {
    "use strict";
    function real(z) {
      return z.re;
    }
    module.exports = real;
  }
});

// node_modules/@stdlib/complex/float32/real/lib/index.js
var require_lib135 = __commonJS({
  "node_modules/@stdlib/complex/float32/real/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main120();
    module.exports = main;
  }
});

// node_modules/@stdlib/complex/float32/imag/lib/main.js
var require_main121 = __commonJS({
  "node_modules/@stdlib/complex/float32/imag/lib/main.js"(exports, module) {
    "use strict";
    function imag(z) {
      return z.im;
    }
    module.exports = imag;
  }
});

// node_modules/@stdlib/complex/float32/imag/lib/index.js
var require_lib136 = __commonJS({
  "node_modules/@stdlib/complex/float32/imag/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main121();
    module.exports = main;
  }
});

// node_modules/@stdlib/strided/base/reinterpret-complex64/lib/main.js
var require_main122 = __commonJS({
  "node_modules/@stdlib/strided/base/reinterpret-complex64/lib/main.js"(exports, module) {
    "use strict";
    var Float32Array2 = require_lib101();
    function reinterpret(x, offset) {
      return new Float32Array2(x.buffer, x.byteOffset + x.BYTES_PER_ELEMENT * offset, 2 * (x.length - offset));
    }
    module.exports = reinterpret;
  }
});

// node_modules/@stdlib/strided/base/reinterpret-complex64/lib/index.js
var require_lib137 = __commonJS({
  "node_modules/@stdlib/strided/base/reinterpret-complex64/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main122();
    module.exports = main;
  }
});

// node_modules/@stdlib/strided/base/reinterpret-complex128/lib/main.js
var require_main123 = __commonJS({
  "node_modules/@stdlib/strided/base/reinterpret-complex128/lib/main.js"(exports, module) {
    "use strict";
    var Float64Array2 = require_lib51();
    function reinterpret(x, offset) {
      return new Float64Array2(x.buffer, x.byteOffset + x.BYTES_PER_ELEMENT * offset, 2 * (x.length - offset));
    }
    module.exports = reinterpret;
  }
});

// node_modules/@stdlib/strided/base/reinterpret-complex128/lib/index.js
var require_lib138 = __commonJS({
  "node_modules/@stdlib/strided/base/reinterpret-complex128/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main123();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/complex64/lib/from_iterator.js
var require_from_iterator = __commonJS({
  "node_modules/@stdlib/array/complex64/lib/from_iterator.js"(exports, module) {
    "use strict";
    var isArrayLikeObject = require_lib9();
    var isComplexLike = require_lib129();
    var realf = require_lib135();
    var imagf = require_lib136();
    var format = require_lib3();
    function fromIterator(it) {
      var out;
      var v;
      var z;
      out = [];
      while (true) {
        v = it.next();
        if (v.done) {
          break;
        }
        z = v.value;
        if (isArrayLikeObject(z) && z.length >= 2) {
          out.push(z[0], z[1]);
        } else if (isComplexLike(z)) {
          out.push(realf(z), imagf(z));
        } else {
          return new TypeError(format("invalid argument. An iterator must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", z));
        }
      }
      return out;
    }
    module.exports = fromIterator;
  }
});

// node_modules/@stdlib/array/complex64/lib/from_iterator_map.js
var require_from_iterator_map = __commonJS({
  "node_modules/@stdlib/array/complex64/lib/from_iterator_map.js"(exports, module) {
    "use strict";
    var isArrayLikeObject = require_lib9();
    var isComplexLike = require_lib129();
    var realf = require_lib135();
    var imagf = require_lib136();
    var format = require_lib3();
    function fromIteratorMap(it, clbk, thisArg) {
      var out;
      var v;
      var z;
      var i;
      out = [];
      i = -1;
      while (true) {
        v = it.next();
        if (v.done) {
          break;
        }
        i += 1;
        z = clbk.call(thisArg, v.value, i);
        if (isArrayLikeObject(z) && z.length >= 2) {
          out.push(z[0], z[1]);
        } else if (isComplexLike(z)) {
          out.push(realf(z), imagf(z));
        } else {
          return new TypeError(format("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", z));
        }
      }
      return out;
    }
    module.exports = fromIteratorMap;
  }
});

// node_modules/@stdlib/array/complex64/lib/from_array.js
var require_from_array = __commonJS({
  "node_modules/@stdlib/array/complex64/lib/from_array.js"(exports, module) {
    "use strict";
    var isComplexLike = require_lib129();
    var realf = require_lib135();
    var imagf = require_lib136();
    function fromArray(buf, arr) {
      var len;
      var v;
      var i;
      var j;
      len = arr.length;
      j = 0;
      for (i = 0; i < len; i++) {
        v = arr[i];
        if (!isComplexLike(v)) {
          return null;
        }
        buf[j] = realf(v);
        buf[j + 1] = imagf(v);
        j += 2;
      }
      return buf;
    }
    module.exports = fromArray;
  }
});

// node_modules/@stdlib/array/complex64/lib/main.js
var require_main124 = __commonJS({
  "node_modules/@stdlib/array/complex64/lib/main.js"(exports, module) {
    "use strict";
    var isNonNegativeInteger = require_lib123().isPrimitive;
    var isArrayLikeObject = require_lib9();
    var isCollection = require_lib71();
    var isArrayBuffer = require_lib48();
    var isObject = require_lib124();
    var isArray = require_lib29();
    var isStringArray = require_lib125().primitives;
    var isString = require_lib26().isPrimitive;
    var isFunction = require_lib35();
    var isComplexLike = require_lib129();
    var isEven = require_lib130();
    var isInteger = require_lib7();
    var isComplex64Array = require_lib131();
    var isComplex128Array = require_lib132();
    var hasIteratorSymbolSupport = require_lib133();
    var ITERATOR_SYMBOL = require_lib134();
    var setReadOnly = require_lib5();
    var setReadOnlyAccessor = require_lib18();
    var Float32Array2 = require_lib101();
    var Complex64 = require_lib128();
    var format = require_lib3();
    var realf = require_lib135();
    var imagf = require_lib136();
    var floor = require_lib6();
    var reinterpret64 = require_lib137();
    var reinterpret128 = require_lib138();
    var getter = require_lib86();
    var accessorGetter = require_lib84();
    var fromIterator = require_from_iterator();
    var fromIteratorMap = require_from_iterator_map();
    var fromArray = require_from_array();
    var BYTES_PER_ELEMENT = Float32Array2.BYTES_PER_ELEMENT * 2;
    var HAS_ITERATOR_SYMBOL = hasIteratorSymbolSupport();
    function isComplexArray(value) {
      return value instanceof Complex64Array || typeof value === "object" && value !== null && (value.constructor.name === "Complex64Array" || value.constructor.name === "Complex128Array") && typeof value._length === "number" && // eslint-disable-line no-underscore-dangle
      // NOTE: we don't perform a more rigorous test here for a typed array for performance reasons, as robustly checking for a typed array instance could require walking the prototype tree and performing relatively expensive constructor checks...
      typeof value._buffer === "object";
    }
    function isComplexArrayConstructor(value) {
      return value === Complex64Array || // NOTE: weaker test in order to avoid a circular dependency with Complex128Array...
      value.name === "Complex128Array";
    }
    function getComplex64(buf, idx) {
      idx *= 2;
      return new Complex64(buf[idx], buf[idx + 1]);
    }
    function Complex64Array() {
      var byteOffset;
      var nargs;
      var buf;
      var len;
      nargs = arguments.length;
      if (!(this instanceof Complex64Array)) {
        if (nargs === 0) {
          return new Complex64Array();
        }
        if (nargs === 1) {
          return new Complex64Array(arguments[0]);
        }
        if (nargs === 2) {
          return new Complex64Array(arguments[0], arguments[1]);
        }
        return new Complex64Array(arguments[0], arguments[1], arguments[2]);
      }
      if (nargs === 0) {
        buf = new Float32Array2(0);
      } else if (nargs === 1) {
        if (isNonNegativeInteger(arguments[0])) {
          buf = new Float32Array2(arguments[0] * 2);
        } else if (isCollection(arguments[0])) {
          buf = arguments[0];
          len = buf.length;
          if (len && isArray(buf) && isComplexLike(buf[0])) {
            buf = fromArray(new Float32Array2(len * 2), buf);
            if (buf === null) {
              if (!isEven(len)) {
                throw new RangeError(format("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.", len));
              }
              buf = new Float32Array2(arguments[0]);
            }
          } else {
            if (isComplex64Array(buf)) {
              buf = reinterpret64(buf, 0);
            } else if (isComplex128Array(buf)) {
              buf = reinterpret128(buf, 0);
            } else if (!isEven(len)) {
              throw new RangeError(format("invalid argument. Array-like object and typed array arguments must have a length which is a multiple of two. Length: `%u`.", len));
            }
            buf = new Float32Array2(buf);
          }
        } else if (isArrayBuffer(arguments[0])) {
          buf = arguments[0];
          if (!isInteger(buf.byteLength / BYTES_PER_ELEMENT)) {
            throw new RangeError(format("invalid argument. ArrayBuffer byte length must be a multiple of %u. Byte length: `%u`.", BYTES_PER_ELEMENT, buf.byteLength));
          }
          buf = new Float32Array2(buf);
        } else if (isObject(arguments[0])) {
          buf = arguments[0];
          if (HAS_ITERATOR_SYMBOL === false) {
            throw new TypeError(format("invalid argument. Environment lacks Symbol.iterator support. Must provide a length, ArrayBuffer, typed array, or array-like object. Value: `%s`.", buf));
          }
          if (!isFunction(buf[ITERATOR_SYMBOL])) {
            throw new TypeError(format("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", buf));
          }
          buf = buf[ITERATOR_SYMBOL]();
          if (!isFunction(buf.next)) {
            throw new TypeError(format("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", buf));
          }
          buf = fromIterator(buf);
          if (buf instanceof Error) {
            throw buf;
          }
          buf = new Float32Array2(buf);
        } else {
          throw new TypeError(format("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", arguments[0]));
        }
      } else {
        buf = arguments[0];
        if (!isArrayBuffer(buf)) {
          throw new TypeError(format("invalid argument. First argument must be an ArrayBuffer. Value: `%s`.", buf));
        }
        byteOffset = arguments[1];
        if (!isNonNegativeInteger(byteOffset)) {
          throw new TypeError(format("invalid argument. Byte offset must be a nonnegative integer. Value: `%s`.", byteOffset));
        }
        if (!isInteger(byteOffset / BYTES_PER_ELEMENT)) {
          throw new RangeError(format("invalid argument. Byte offset must be a multiple of %u. Value: `%u`.", BYTES_PER_ELEMENT, byteOffset));
        }
        if (nargs === 2) {
          len = buf.byteLength - byteOffset;
          if (!isInteger(len / BYTES_PER_ELEMENT)) {
            throw new RangeError(format("invalid arguments. ArrayBuffer view byte length must be a multiple of %u. View byte length: `%u`.", BYTES_PER_ELEMENT, len));
          }
          buf = new Float32Array2(buf, byteOffset);
        } else {
          len = arguments[2];
          if (!isNonNegativeInteger(len)) {
            throw new TypeError(format("invalid argument. Length must be a nonnegative integer. Value: `%s`.", len));
          }
          if (len * BYTES_PER_ELEMENT > buf.byteLength - byteOffset) {
            throw new RangeError(format("invalid arguments. ArrayBuffer has insufficient capacity. Either decrease the array length or provide a bigger buffer. Minimum capacity: `%u`.", len * BYTES_PER_ELEMENT));
          }
          buf = new Float32Array2(buf, byteOffset, len * 2);
        }
      }
      setReadOnly(this, "_buffer", buf);
      setReadOnly(this, "_length", buf.length / 2);
      return this;
    }
    setReadOnly(Complex64Array, "BYTES_PER_ELEMENT", BYTES_PER_ELEMENT);
    setReadOnly(Complex64Array, "name", "Complex64Array");
    setReadOnly(Complex64Array, "from", function from(src) {
      var thisArg;
      var nargs;
      var clbk;
      var out;
      var buf;
      var tmp;
      var get;
      var len;
      var flg;
      var v;
      var i;
      var j;
      if (!isFunction(this)) {
        throw new TypeError("invalid invocation. `this` context must be a constructor.");
      }
      if (!isComplexArrayConstructor(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      nargs = arguments.length;
      if (nargs > 1) {
        clbk = arguments[1];
        if (!isFunction(clbk)) {
          throw new TypeError(format("invalid argument. Second argument must be a function. Value: `%s`.", clbk));
        }
        if (nargs > 2) {
          thisArg = arguments[2];
        }
      }
      if (isComplexArray(src)) {
        len = src.length;
        if (clbk) {
          out = new this(len);
          buf = out._buffer;
          j = 0;
          for (i = 0; i < len; i++) {
            v = clbk.call(thisArg, src.get(i), i);
            if (isComplexLike(v)) {
              buf[j] = realf(v);
              buf[j + 1] = imagf(v);
            } else if (isArrayLikeObject(v) && v.length >= 2) {
              buf[j] = v[0];
              buf[j + 1] = v[1];
            } else {
              throw new TypeError(format("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", v));
            }
            j += 2;
          }
          return out;
        }
        return new this(src);
      }
      if (isCollection(src)) {
        if (clbk) {
          len = src.length;
          if (src.get && src.set) {
            get = accessorGetter("default");
          } else {
            get = getter("default");
          }
          for (i = 0; i < len; i++) {
            if (!isComplexLike(get(src, i))) {
              flg = true;
              break;
            }
          }
          if (flg) {
            if (!isEven(len)) {
              throw new RangeError(format("invalid argument. First argument must have a length which is a multiple of %u. Length: `%u`.", 2, len));
            }
            out = new this(len / 2);
            buf = out._buffer;
            for (i = 0; i < len; i++) {
              buf[i] = clbk.call(thisArg, get(src, i), i);
            }
            return out;
          }
          out = new this(len);
          buf = out._buffer;
          j = 0;
          for (i = 0; i < len; i++) {
            v = clbk.call(thisArg, get(src, i), i);
            if (isComplexLike(v)) {
              buf[j] = realf(v);
              buf[j + 1] = imagf(v);
            } else if (isArrayLikeObject(v) && v.length >= 2) {
              buf[j] = v[0];
              buf[j + 1] = v[1];
            } else {
              throw new TypeError(format("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", v));
            }
            j += 2;
          }
          return out;
        }
        return new this(src);
      }
      if (isObject(src) && HAS_ITERATOR_SYMBOL && isFunction(src[ITERATOR_SYMBOL])) {
        buf = src[ITERATOR_SYMBOL]();
        if (!isFunction(buf.next)) {
          throw new TypeError(format("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.", src));
        }
        if (clbk) {
          tmp = fromIteratorMap(buf, clbk, thisArg);
        } else {
          tmp = fromIterator(buf);
        }
        if (tmp instanceof Error) {
          throw tmp;
        }
        len = tmp.length / 2;
        out = new this(len);
        buf = out._buffer;
        for (i = 0; i < len; i++) {
          buf[i] = tmp[i];
        }
        return out;
      }
      throw new TypeError(format("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.", src));
    });
    setReadOnly(Complex64Array, "of", function of() {
      var args;
      var i;
      if (!isFunction(this)) {
        throw new TypeError("invalid invocation. `this` context must be a constructor.");
      }
      if (!isComplexArrayConstructor(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      args = [];
      for (i = 0; i < arguments.length; i++) {
        args.push(arguments[i]);
      }
      return new this(args);
    });
    setReadOnly(Complex64Array.prototype, "at", function at(idx) {
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isInteger(idx)) {
        throw new TypeError(format("invalid argument. Must provide an integer. Value: `%s`.", idx));
      }
      if (idx < 0) {
        idx += this._length;
      }
      if (idx < 0 || idx >= this._length) {
        return;
      }
      return getComplex64(this._buffer, idx);
    });
    setReadOnlyAccessor(Complex64Array.prototype, "buffer", function get() {
      return this._buffer.buffer;
    });
    setReadOnlyAccessor(Complex64Array.prototype, "byteLength", function get() {
      return this._buffer.byteLength;
    });
    setReadOnlyAccessor(Complex64Array.prototype, "byteOffset", function get() {
      return this._buffer.byteOffset;
    });
    setReadOnly(Complex64Array.prototype, "BYTES_PER_ELEMENT", Complex64Array.BYTES_PER_ELEMENT);
    setReadOnly(Complex64Array.prototype, "copyWithin", function copyWithin(target, start) {
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (arguments.length === 2) {
        this._buffer.copyWithin(target * 2, start * 2);
      } else {
        this._buffer.copyWithin(target * 2, start * 2, arguments[2] * 2);
      }
      return this;
    });
    setReadOnly(Complex64Array.prototype, "entries", function entries() {
      var self2;
      var iter;
      var len;
      var buf;
      var FLG;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      self2 = this;
      buf = this._buffer;
      len = this._length;
      i = -1;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        return {
          "value": [i, getComplex64(buf, i)],
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.entries();
      }
    });
    setReadOnly(Complex64Array.prototype, "every", function every(predicate, thisArg) {
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        if (!predicate.call(thisArg, getComplex64(buf, i), i, this)) {
          return false;
        }
      }
      return true;
    });
    setReadOnly(Complex64Array.prototype, "fill", function fill(value, start, end) {
      var buf;
      var len;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(value)) {
        throw new TypeError(format("invalid argument. First argument must be a complex number. Value: `%s`.", value));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        if (!isInteger(start)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", start));
        }
        if (start < 0) {
          start += len;
          if (start < 0) {
            start = 0;
          }
        }
        if (arguments.length > 2) {
          if (!isInteger(end)) {
            throw new TypeError(format("invalid argument. Third argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          }
          if (end > len) {
            end = len;
          }
        } else {
          end = len;
        }
      } else {
        start = 0;
        end = len;
      }
      re = realf(value);
      im = imagf(value);
      for (i = start; i < end; i++) {
        idx = 2 * i;
        buf[idx] = re;
        buf[idx + 1] = im;
      }
      return this;
    });
    setReadOnly(Complex64Array.prototype, "filter", function filter(predicate, thisArg) {
      var buf;
      var out;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      out = [];
      for (i = 0; i < this._length; i++) {
        z = getComplex64(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          out.push(z);
        }
      }
      return new this.constructor(out);
    });
    setReadOnly(Complex64Array.prototype, "find", function find(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        z = getComplex64(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return z;
        }
      }
    });
    setReadOnly(Complex64Array.prototype, "findIndex", function findIndex(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        z = getComplex64(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex64Array.prototype, "findLast", function findLast(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = this._length - 1; i >= 0; i--) {
        z = getComplex64(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return z;
        }
      }
    });
    setReadOnly(Complex64Array.prototype, "findLastIndex", function findLastIndex(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = this._length - 1; i >= 0; i--) {
        z = getComplex64(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex64Array.prototype, "forEach", function forEach(fcn, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(fcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", fcn));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        z = getComplex64(buf, i);
        fcn.call(thisArg, z, i, this);
      }
    });
    setReadOnly(Complex64Array.prototype, "get", function get(idx) {
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isNonNegativeInteger(idx)) {
        throw new TypeError(format("invalid argument. Must provide a nonnegative integer. Value: `%s`.", idx));
      }
      if (idx >= this._length) {
        return;
      }
      return getComplex64(this._buffer, idx);
    });
    setReadOnly(Complex64Array.prototype, "includes", function includes(searchElement, fromIndex) {
      var buf;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(searchElement)) {
        throw new TypeError(format("invalid argument. First argument must be a complex number. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex < 0) {
          fromIndex += this._length;
          if (fromIndex < 0) {
            fromIndex = 0;
          }
        }
      } else {
        fromIndex = 0;
      }
      re = realf(searchElement);
      im = imagf(searchElement);
      buf = this._buffer;
      for (i = fromIndex; i < this._length; i++) {
        idx = 2 * i;
        if (re === buf[idx] && im === buf[idx + 1]) {
          return true;
        }
      }
      return false;
    });
    setReadOnly(Complex64Array.prototype, "indexOf", function indexOf(searchElement, fromIndex) {
      var buf;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(searchElement)) {
        throw new TypeError(format("invalid argument. First argument must be a complex number. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex < 0) {
          fromIndex += this._length;
          if (fromIndex < 0) {
            fromIndex = 0;
          }
        }
      } else {
        fromIndex = 0;
      }
      re = realf(searchElement);
      im = imagf(searchElement);
      buf = this._buffer;
      for (i = fromIndex; i < this._length; i++) {
        idx = 2 * i;
        if (re === buf[idx] && im === buf[idx + 1]) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex64Array.prototype, "join", function join(separator) {
      var out;
      var buf;
      var sep;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (arguments.length === 0) {
        sep = ",";
      } else if (isString(separator)) {
        sep = separator;
      } else {
        throw new TypeError(format("invalid argument. First argument must be a string. Value: `%s`.", separator));
      }
      out = [];
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        out.push(getComplex64(buf, i).toString());
      }
      return out.join(sep);
    });
    setReadOnly(Complex64Array.prototype, "keys", function keys() {
      var self2;
      var iter;
      var len;
      var FLG;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      self2 = this;
      len = this._length;
      i = -1;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        return {
          "value": i,
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.keys();
      }
    });
    setReadOnly(Complex64Array.prototype, "lastIndexOf", function lastIndexOf(searchElement, fromIndex) {
      var buf;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(searchElement)) {
        throw new TypeError(format("invalid argument. First argument must be a complex number. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex >= this._length) {
          fromIndex = this._length - 1;
        } else if (fromIndex < 0) {
          fromIndex += this._length;
        }
      } else {
        fromIndex = this._length - 1;
      }
      re = realf(searchElement);
      im = imagf(searchElement);
      buf = this._buffer;
      for (i = fromIndex; i >= 0; i--) {
        idx = 2 * i;
        if (re === buf[idx] && im === buf[idx + 1]) {
          return i;
        }
      }
      return -1;
    });
    setReadOnlyAccessor(Complex64Array.prototype, "length", function get() {
      return this._length;
    });
    setReadOnly(Complex64Array.prototype, "map", function map(fcn, thisArg) {
      var outbuf;
      var buf;
      var out;
      var i;
      var v;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(fcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", fcn));
      }
      buf = this._buffer;
      out = new this.constructor(this._length);
      outbuf = out._buffer;
      for (i = 0; i < this._length; i++) {
        v = fcn.call(thisArg, getComplex64(buf, i), i, this);
        if (isComplexLike(v)) {
          outbuf[2 * i] = realf(v);
          outbuf[2 * i + 1] = imagf(v);
        } else if (isArrayLikeObject(v) && v.length === 2) {
          outbuf[2 * i] = v[0];
          outbuf[2 * i + 1] = v[1];
        } else {
          throw new TypeError(format("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", v));
        }
      }
      return out;
    });
    setReadOnly(Complex64Array.prototype, "reduce", function reduce(reducer, initialValue) {
      var buf;
      var acc;
      var len;
      var v;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(reducer)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", reducer));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        acc = initialValue;
        i = 0;
      } else {
        if (len === 0) {
          throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");
        }
        acc = getComplex64(buf, 0);
        i = 1;
      }
      for (; i < len; i++) {
        v = getComplex64(buf, i);
        acc = reducer(acc, v, i, this);
      }
      return acc;
    });
    setReadOnly(Complex64Array.prototype, "reduceRight", function reduceRight(reducer, initialValue) {
      var buf;
      var acc;
      var len;
      var v;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(reducer)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", reducer));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        acc = initialValue;
        i = len - 1;
      } else {
        if (len === 0) {
          throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");
        }
        acc = getComplex64(buf, len - 1);
        i = len - 2;
      }
      for (; i >= 0; i--) {
        v = getComplex64(buf, i);
        acc = reducer(acc, v, i, this);
      }
      return acc;
    });
    setReadOnly(Complex64Array.prototype, "reverse", function reverse() {
      var buf;
      var tmp;
      var len;
      var N;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      len = this._length;
      buf = this._buffer;
      N = floor(len / 2);
      for (i = 0; i < N; i++) {
        j = len - i - 1;
        tmp = buf[2 * i];
        buf[2 * i] = buf[2 * j];
        buf[2 * j] = tmp;
        tmp = buf[2 * i + 1];
        buf[2 * i + 1] = buf[2 * j + 1];
        buf[2 * j + 1] = tmp;
      }
      return this;
    });
    setReadOnly(Complex64Array.prototype, "set", function set(value) {
      var sbuf;
      var idx;
      var buf;
      var tmp;
      var flg;
      var N;
      var v;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      buf = this._buffer;
      if (arguments.length > 1) {
        idx = arguments[1];
        if (!isNonNegativeInteger(idx)) {
          throw new TypeError(format("invalid argument. Index argument must be a nonnegative integer. Value: `%s`.", idx));
        }
      } else {
        idx = 0;
      }
      if (isComplexLike(value)) {
        if (idx >= this._length) {
          throw new RangeError(format("invalid argument. Index argument is out-of-bounds. Value: `%u`.", idx));
        }
        idx *= 2;
        buf[idx] = realf(value);
        buf[idx + 1] = imagf(value);
        return;
      }
      if (isComplexArray(value)) {
        N = value._length;
        if (idx + N > this._length) {
          throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");
        }
        sbuf = value._buffer;
        j = buf.byteOffset + idx * BYTES_PER_ELEMENT;
        if (sbuf.buffer === buf.buffer && (sbuf.byteOffset < j && sbuf.byteOffset + sbuf.byteLength > j)) {
          tmp = new Float32Array2(sbuf.length);
          for (i = 0; i < sbuf.length; i++) {
            tmp[i] = sbuf[i];
          }
          sbuf = tmp;
        }
        idx *= 2;
        j = 0;
        for (i = 0; i < N; i++) {
          buf[idx] = sbuf[j];
          buf[idx + 1] = sbuf[j + 1];
          idx += 2;
          j += 2;
        }
        return;
      }
      if (isCollection(value)) {
        N = value.length;
        for (i = 0; i < N; i++) {
          if (!isComplexLike(value[i])) {
            flg = true;
            break;
          }
        }
        if (flg) {
          if (!isEven(N)) {
            throw new RangeError(format("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.", N));
          }
          if (idx + N / 2 > this._length) {
            throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");
          }
          sbuf = value;
          j = buf.byteOffset + idx * BYTES_PER_ELEMENT;
          if (sbuf.buffer === buf.buffer && (sbuf.byteOffset < j && sbuf.byteOffset + sbuf.byteLength > j)) {
            tmp = new Float32Array2(N);
            for (i = 0; i < N; i++) {
              tmp[i] = sbuf[i];
            }
            sbuf = tmp;
          }
          idx *= 2;
          N /= 2;
          j = 0;
          for (i = 0; i < N; i++) {
            buf[idx] = sbuf[j];
            buf[idx + 1] = sbuf[j + 1];
            idx += 2;
            j += 2;
          }
          return;
        }
        if (idx + N > this._length) {
          throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");
        }
        idx *= 2;
        for (i = 0; i < N; i++) {
          v = value[i];
          buf[idx] = realf(v);
          buf[idx + 1] = imagf(v);
          idx += 2;
        }
        return;
      }
      throw new TypeError(format("invalid argument. First argument must be either a complex number, an array-like object, or a complex number array. Value: `%s`.", value));
    });
    setReadOnly(Complex64Array.prototype, "slice", function slice(start, end) {
      var outlen;
      var outbuf;
      var out;
      var idx;
      var buf;
      var len;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length === 0) {
        start = 0;
        end = len;
      } else {
        if (!isInteger(start)) {
          throw new TypeError(format("invalid argument. First argument must be an integer. Value: `%s`.", start));
        }
        if (start < 0) {
          start += len;
          if (start < 0) {
            start = 0;
          }
        }
        if (arguments.length === 1) {
          end = len;
        } else {
          if (!isInteger(end)) {
            throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          } else if (end > len) {
            end = len;
          }
        }
      }
      if (start < end) {
        outlen = end - start;
      } else {
        outlen = 0;
      }
      out = new this.constructor(outlen);
      outbuf = out._buffer;
      for (i = 0; i < outlen; i++) {
        idx = 2 * (i + start);
        outbuf[2 * i] = buf[idx];
        outbuf[2 * i + 1] = buf[idx + 1];
      }
      return out;
    });
    setReadOnly(Complex64Array.prototype, "some", function some(predicate, thisArg) {
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        if (predicate.call(thisArg, getComplex64(buf, i), i, this)) {
          return true;
        }
      }
      return false;
    });
    setReadOnly(Complex64Array.prototype, "sort", function sort(compareFcn) {
      var tmp;
      var buf;
      var len;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(compareFcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", compareFcn));
      }
      buf = this._buffer;
      len = this._length;
      tmp = [];
      for (i = 0; i < len; i++) {
        tmp.push(getComplex64(buf, i));
      }
      tmp.sort(compareFcn);
      for (i = 0; i < len; i++) {
        j = 2 * i;
        buf[j] = realf(tmp[i]);
        buf[j + 1] = imagf(tmp[i]);
      }
      return this;
    });
    setReadOnly(Complex64Array.prototype, "subarray", function subarray(begin, end) {
      var offset;
      var buf;
      var len;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length === 0) {
        begin = 0;
        end = len;
      } else {
        if (!isInteger(begin)) {
          throw new TypeError(format("invalid argument. First argument must be an integer. Value: `%s`.", begin));
        }
        if (begin < 0) {
          begin += len;
          if (begin < 0) {
            begin = 0;
          }
        }
        if (arguments.length === 1) {
          end = len;
        } else {
          if (!isInteger(end)) {
            throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          } else if (end > len) {
            end = len;
          }
        }
      }
      if (begin >= len) {
        len = 0;
        offset = buf.byteLength;
      } else if (begin >= end) {
        len = 0;
        offset = buf.byteOffset + begin * BYTES_PER_ELEMENT;
      } else {
        len = end - begin;
        offset = buf.byteOffset + begin * BYTES_PER_ELEMENT;
      }
      return new this.constructor(buf.buffer, offset, len < 0 ? 0 : len);
    });
    setReadOnly(Complex64Array.prototype, "toLocaleString", function toLocaleString(locales, options) {
      var opts;
      var loc;
      var out;
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (arguments.length === 0) {
        loc = [];
      } else if (isString(locales) || isStringArray(locales)) {
        loc = locales;
      } else {
        throw new TypeError(format("invalid argument. First argument must be a string or an array of strings. Value: `%s`.", locales));
      }
      if (arguments.length < 2) {
        opts = {};
      } else if (isObject(options)) {
        opts = options;
      } else {
        throw new TypeError(format("invalid argument. Options argument must be an object. Value: `%s`.", options));
      }
      buf = this._buffer;
      out = [];
      for (i = 0; i < this._length; i++) {
        out.push(getComplex64(buf, i).toLocaleString(loc, opts));
      }
      return out.join(",");
    });
    setReadOnly(Complex64Array.prototype, "toReversed", function toReversed() {
      var outbuf;
      var out;
      var len;
      var buf;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      len = this._length;
      out = new this.constructor(len);
      buf = this._buffer;
      outbuf = out._buffer;
      for (i = 0; i < len; i++) {
        j = len - i - 1;
        outbuf[2 * i] = buf[2 * j];
        outbuf[2 * i + 1] = buf[2 * j + 1];
      }
      return out;
    });
    setReadOnly(Complex64Array.prototype, "toSorted", function toSorted(compareFcn) {
      var tmp;
      var buf;
      var len;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(compareFcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", compareFcn));
      }
      buf = this._buffer;
      len = this._length;
      tmp = [];
      for (i = 0; i < len; i++) {
        tmp.push(getComplex64(buf, i));
      }
      tmp.sort(compareFcn);
      return new Complex64Array(tmp);
    });
    setReadOnly(Complex64Array.prototype, "toString", function toString() {
      var out;
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      out = [];
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        out.push(getComplex64(buf, i).toString());
      }
      return out.join(",");
    });
    setReadOnly(Complex64Array.prototype, "values", function values() {
      var iter;
      var self2;
      var len;
      var FLG;
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      self2 = this;
      buf = this._buffer;
      len = this._length;
      i = -1;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        return {
          "value": getComplex64(buf, i),
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.values();
      }
    });
    setReadOnly(Complex64Array.prototype, "with", function copyWith(index, value) {
      var buf;
      var out;
      var len;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isInteger(index)) {
        throw new TypeError(format("invalid argument. First argument must be an integer. Value: `%s`.", index));
      }
      len = this._length;
      if (index < 0) {
        index += len;
      }
      if (index < 0 || index >= len) {
        throw new RangeError(format("invalid argument. Index argument is out-of-bounds. Value: `%s`.", index));
      }
      if (!isComplexLike(value)) {
        throw new TypeError(format("invalid argument. Second argument must be a complex number. Value: `%s`.", value));
      }
      out = new this.constructor(this._buffer);
      buf = out._buffer;
      buf[2 * index] = realf(value);
      buf[2 * index + 1] = imagf(value);
      return out;
    });
    module.exports = Complex64Array;
  }
});

// node_modules/@stdlib/array/complex64/lib/index.js
var require_lib139 = __commonJS({
  "node_modules/@stdlib/array/complex64/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main124();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/complex128/lib/from_iterator.js
var require_from_iterator2 = __commonJS({
  "node_modules/@stdlib/array/complex128/lib/from_iterator.js"(exports, module) {
    "use strict";
    var isArrayLikeObject = require_lib9();
    var isComplexLike = require_lib129();
    var format = require_lib3();
    var real = require_lib24();
    var imag = require_lib25();
    function fromIterator(it) {
      var out;
      var v;
      var z;
      out = [];
      while (true) {
        v = it.next();
        if (v.done) {
          break;
        }
        z = v.value;
        if (isArrayLikeObject(z) && z.length >= 2) {
          out.push(z[0], z[1]);
        } else if (isComplexLike(z)) {
          out.push(real(z), imag(z));
        } else {
          return new TypeError(format("invalid argument. An iterator must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", z));
        }
      }
      return out;
    }
    module.exports = fromIterator;
  }
});

// node_modules/@stdlib/array/complex128/lib/from_iterator_map.js
var require_from_iterator_map2 = __commonJS({
  "node_modules/@stdlib/array/complex128/lib/from_iterator_map.js"(exports, module) {
    "use strict";
    var isArrayLikeObject = require_lib9();
    var isComplexLike = require_lib129();
    var format = require_lib3();
    var real = require_lib24();
    var imag = require_lib25();
    function fromIteratorMap(it, clbk, thisArg) {
      var out;
      var v;
      var z;
      var i;
      out = [];
      i = -1;
      while (true) {
        v = it.next();
        if (v.done) {
          break;
        }
        i += 1;
        z = clbk.call(thisArg, v.value, i);
        if (isArrayLikeObject(z) && z.length >= 2) {
          out.push(z[0], z[1]);
        } else if (isComplexLike(z)) {
          out.push(real(z), imag(z));
        } else {
          return new TypeError(format("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", z));
        }
      }
      return out;
    }
    module.exports = fromIteratorMap;
  }
});

// node_modules/@stdlib/array/complex128/lib/from_array.js
var require_from_array2 = __commonJS({
  "node_modules/@stdlib/array/complex128/lib/from_array.js"(exports, module) {
    "use strict";
    var isComplexLike = require_lib129();
    var real = require_lib24();
    var imag = require_lib25();
    function fromArray(buf, arr) {
      var len;
      var v;
      var i;
      var j;
      len = arr.length;
      j = 0;
      for (i = 0; i < len; i++) {
        v = arr[i];
        if (!isComplexLike(v)) {
          return null;
        }
        buf[j] = real(v);
        buf[j + 1] = imag(v);
        j += 2;
      }
      return buf;
    }
    module.exports = fromArray;
  }
});

// node_modules/@stdlib/array/complex128/lib/main.js
var require_main125 = __commonJS({
  "node_modules/@stdlib/array/complex128/lib/main.js"(exports, module) {
    "use strict";
    var isNonNegativeInteger = require_lib123().isPrimitive;
    var isArrayLikeObject = require_lib9();
    var isCollection = require_lib71();
    var isArrayBuffer = require_lib48();
    var isObject = require_lib124();
    var isArray = require_lib29();
    var isStringArray = require_lib125().primitives;
    var isString = require_lib26();
    var isFunction = require_lib35();
    var isComplexLike = require_lib129();
    var isEven = require_lib130();
    var isInteger = require_lib7();
    var isComplex64Array = require_lib131();
    var isComplex128Array = require_lib132();
    var hasIteratorSymbolSupport = require_lib133();
    var ITERATOR_SYMBOL = require_lib134();
    var setReadOnly = require_lib5();
    var setReadOnlyAccessor = require_lib18();
    var Float64Array2 = require_lib51();
    var Complex128 = require_lib126();
    var real = require_lib24();
    var imag = require_lib25();
    var floor = require_lib6();
    var reinterpret64 = require_lib137();
    var reinterpret128 = require_lib138();
    var getter = require_lib86();
    var accessorGetter = require_lib84();
    var format = require_lib3();
    var fromIterator = require_from_iterator2();
    var fromIteratorMap = require_from_iterator_map2();
    var fromArray = require_from_array2();
    var BYTES_PER_ELEMENT = Float64Array2.BYTES_PER_ELEMENT * 2;
    var HAS_ITERATOR_SYMBOL = hasIteratorSymbolSupport();
    function isComplexArray(value) {
      return value instanceof Complex128Array || typeof value === "object" && value !== null && (value.constructor.name === "Complex64Array" || value.constructor.name === "Complex128Array") && typeof value._length === "number" && // eslint-disable-line no-underscore-dangle
      // NOTE: we don't perform a more rigorous test here for a typed array for performance reasons, as robustly checking for a typed array instance could require walking the prototype tree and performing relatively expensive constructor checks...
      typeof value._buffer === "object";
    }
    function isComplexArrayConstructor(value) {
      return value === Complex128Array || // NOTE: weaker test in order to avoid a circular dependency with Complex64Array...
      value.name === "Complex64Array";
    }
    function getComplex128(buf, idx) {
      idx *= 2;
      return new Complex128(buf[idx], buf[idx + 1]);
    }
    function Complex128Array() {
      var byteOffset;
      var nargs;
      var buf;
      var len;
      nargs = arguments.length;
      if (!(this instanceof Complex128Array)) {
        if (nargs === 0) {
          return new Complex128Array();
        }
        if (nargs === 1) {
          return new Complex128Array(arguments[0]);
        }
        if (nargs === 2) {
          return new Complex128Array(arguments[0], arguments[1]);
        }
        return new Complex128Array(arguments[0], arguments[1], arguments[2]);
      }
      if (nargs === 0) {
        buf = new Float64Array2(0);
      } else if (nargs === 1) {
        if (isNonNegativeInteger(arguments[0])) {
          buf = new Float64Array2(arguments[0] * 2);
        } else if (isCollection(arguments[0])) {
          buf = arguments[0];
          len = buf.length;
          if (len && isArray(buf) && isComplexLike(buf[0])) {
            buf = fromArray(new Float64Array2(len * 2), buf);
            if (buf === null) {
              if (!isEven(len)) {
                throw new RangeError(format("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.", len));
              }
              buf = new Float64Array2(arguments[0]);
            }
          } else {
            if (isComplex64Array(buf)) {
              buf = reinterpret64(buf, 0);
            } else if (isComplex128Array(buf)) {
              buf = reinterpret128(buf, 0);
            } else if (!isEven(len)) {
              throw new RangeError(format("invalid argument. Array-like object and typed array arguments must have a length which is a multiple of two. Length: `%u`.", len));
            }
            buf = new Float64Array2(buf);
          }
        } else if (isArrayBuffer(arguments[0])) {
          buf = arguments[0];
          if (!isInteger(buf.byteLength / BYTES_PER_ELEMENT)) {
            throw new RangeError(format("invalid argument. ArrayBuffer byte length must be a multiple of %u. Byte length: `%u`.", BYTES_PER_ELEMENT, buf.byteLength));
          }
          buf = new Float64Array2(buf);
        } else if (isObject(arguments[0])) {
          buf = arguments[0];
          if (HAS_ITERATOR_SYMBOL === false) {
            throw new TypeError(format("invalid argument. Environment lacks Symbol.iterator support. Must provide a length, ArrayBuffer, typed array, or array-like object. Value: `%s`.", buf));
          }
          if (!isFunction(buf[ITERATOR_SYMBOL])) {
            throw new TypeError(format("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", buf));
          }
          buf = buf[ITERATOR_SYMBOL]();
          if (!isFunction(buf.next)) {
            throw new TypeError(format("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", buf));
          }
          buf = fromIterator(buf);
          if (buf instanceof Error) {
            throw buf;
          }
          buf = new Float64Array2(buf);
        } else {
          throw new TypeError(format("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", arguments[0]));
        }
      } else {
        buf = arguments[0];
        if (!isArrayBuffer(buf)) {
          throw new TypeError(format("invalid argument. First argument must be an ArrayBuffer. Value: `%s`.", buf));
        }
        byteOffset = arguments[1];
        if (!isNonNegativeInteger(byteOffset)) {
          throw new TypeError(format("invalid argument. Byte offset must be a nonnegative integer. Value: `%s`.", byteOffset));
        }
        if (!isInteger(byteOffset / BYTES_PER_ELEMENT)) {
          throw new RangeError(format("invalid argument. Byte offset must be a multiple of %u. Value: `%u`.", BYTES_PER_ELEMENT, byteOffset));
        }
        if (nargs === 2) {
          len = buf.byteLength - byteOffset;
          if (!isInteger(len / BYTES_PER_ELEMENT)) {
            throw new RangeError(format("invalid arguments. ArrayBuffer view byte length must be a multiple of %u. View byte length: `%u`.", BYTES_PER_ELEMENT, len));
          }
          buf = new Float64Array2(buf, byteOffset);
        } else {
          len = arguments[2];
          if (!isNonNegativeInteger(len)) {
            throw new TypeError(format("invalid argument. Length must be a nonnegative integer. Value: `%s`.", len));
          }
          if (len * BYTES_PER_ELEMENT > buf.byteLength - byteOffset) {
            throw new RangeError(format("invalid arguments. ArrayBuffer has insufficient capacity. Either decrease the array length or provide a bigger buffer. Minimum capacity: `%u`.", len * BYTES_PER_ELEMENT));
          }
          buf = new Float64Array2(buf, byteOffset, len * 2);
        }
      }
      setReadOnly(this, "_buffer", buf);
      setReadOnly(this, "_length", buf.length / 2);
      return this;
    }
    setReadOnly(Complex128Array, "BYTES_PER_ELEMENT", BYTES_PER_ELEMENT);
    setReadOnly(Complex128Array, "name", "Complex128Array");
    setReadOnly(Complex128Array, "from", function from(src) {
      var thisArg;
      var nargs;
      var clbk;
      var out;
      var buf;
      var tmp;
      var get;
      var len;
      var flg;
      var v;
      var i;
      var j;
      if (!isFunction(this)) {
        throw new TypeError("invalid invocation. `this` context must be a constructor.");
      }
      if (!isComplexArrayConstructor(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      nargs = arguments.length;
      if (nargs > 1) {
        clbk = arguments[1];
        if (!isFunction(clbk)) {
          throw new TypeError(format("invalid argument. Second argument must be a function. Value: `%s`.", clbk));
        }
        if (nargs > 2) {
          thisArg = arguments[2];
        }
      }
      if (isComplexArray(src)) {
        len = src.length;
        if (clbk) {
          out = new this(len);
          buf = out._buffer;
          j = 0;
          for (i = 0; i < len; i++) {
            v = clbk.call(thisArg, src.get(i), i);
            if (isComplexLike(v)) {
              buf[j] = real(v);
              buf[j + 1] = imag(v);
            } else if (isArrayLikeObject(v) && v.length >= 2) {
              buf[j] = v[0];
              buf[j + 1] = v[1];
            } else {
              throw new TypeError(format("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", v));
            }
            j += 2;
          }
          return out;
        }
        return new this(src);
      }
      if (isCollection(src)) {
        if (clbk) {
          len = src.length;
          if (src.get && src.set) {
            get = accessorGetter("default");
          } else {
            get = getter("default");
          }
          for (i = 0; i < len; i++) {
            if (!isComplexLike(get(src, i))) {
              flg = true;
              break;
            }
          }
          if (flg) {
            if (!isEven(len)) {
              throw new RangeError(format("invalid argument. First argument must have a length which is a multiple of two. Length: `%u`.", len));
            }
            out = new this(len / 2);
            buf = out._buffer;
            for (i = 0; i < len; i++) {
              buf[i] = clbk.call(thisArg, get(src, i), i);
            }
            return out;
          }
          out = new this(len);
          buf = out._buffer;
          j = 0;
          for (i = 0; i < len; i++) {
            v = clbk.call(thisArg, get(src, i), i);
            if (isComplexLike(v)) {
              buf[j] = real(v);
              buf[j + 1] = imag(v);
            } else if (isArrayLikeObject(v) && v.length >= 2) {
              buf[j] = v[0];
              buf[j + 1] = v[1];
            } else {
              throw new TypeError(format("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", v));
            }
            j += 2;
          }
          return out;
        }
        return new this(src);
      }
      if (isObject(src) && HAS_ITERATOR_SYMBOL && isFunction(src[ITERATOR_SYMBOL])) {
        buf = src[ITERATOR_SYMBOL]();
        if (!isFunction(buf.next)) {
          throw new TypeError(format("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.", src));
        }
        if (clbk) {
          tmp = fromIteratorMap(buf, clbk, thisArg);
        } else {
          tmp = fromIterator(buf);
        }
        if (tmp instanceof Error) {
          throw tmp;
        }
        len = tmp.length / 2;
        out = new this(len);
        buf = out._buffer;
        for (i = 0; i < len; i++) {
          buf[i] = tmp[i];
        }
        return out;
      }
      throw new TypeError(format("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.", src));
    });
    setReadOnly(Complex128Array, "of", function of() {
      var args;
      var i;
      if (!isFunction(this)) {
        throw new TypeError("invalid invocation. `this` context must be a constructor.");
      }
      if (!isComplexArrayConstructor(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      args = [];
      for (i = 0; i < arguments.length; i++) {
        args.push(arguments[i]);
      }
      return new this(args);
    });
    setReadOnly(Complex128Array.prototype, "at", function at(idx) {
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isInteger(idx)) {
        throw new TypeError(format("invalid argument. Must provide an integer. Value: `%s`.", idx));
      }
      if (idx < 0) {
        idx += this._length;
      }
      if (idx < 0 || idx >= this._length) {
        return;
      }
      return getComplex128(this._buffer, idx);
    });
    setReadOnlyAccessor(Complex128Array.prototype, "buffer", function get() {
      return this._buffer.buffer;
    });
    setReadOnlyAccessor(Complex128Array.prototype, "byteLength", function get() {
      return this._buffer.byteLength;
    });
    setReadOnlyAccessor(Complex128Array.prototype, "byteOffset", function get() {
      return this._buffer.byteOffset;
    });
    setReadOnly(Complex128Array.prototype, "BYTES_PER_ELEMENT", Complex128Array.BYTES_PER_ELEMENT);
    setReadOnly(Complex128Array.prototype, "copyWithin", function copyWithin(target, start) {
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (arguments.length === 2) {
        this._buffer.copyWithin(target * 2, start * 2);
      } else {
        this._buffer.copyWithin(target * 2, start * 2, arguments[2] * 2);
      }
      return this;
    });
    setReadOnly(Complex128Array.prototype, "entries", function entries() {
      var buffer;
      var self2;
      var iter;
      var len;
      var FLG;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      self2 = this;
      buffer = this._buffer;
      len = this._length;
      i = -1;
      j = -2;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        var z;
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        j += 2;
        z = new Complex128(buffer[j], buffer[j + 1]);
        return {
          "value": [i, z],
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.entries();
      }
    });
    setReadOnly(Complex128Array.prototype, "every", function every(predicate, thisArg) {
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        if (!predicate.call(thisArg, getComplex128(buf, i), i, this)) {
          return false;
        }
      }
      return true;
    });
    setReadOnly(Complex128Array.prototype, "fill", function fill(value, start, end) {
      var buf;
      var len;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(value)) {
        throw new TypeError(format("invalid argument. First argument must be a complex number. Value: `%s`.", value));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        if (!isInteger(start)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", start));
        }
        if (start < 0) {
          start += len;
          if (start < 0) {
            start = 0;
          }
        }
        if (arguments.length > 2) {
          if (!isInteger(end)) {
            throw new TypeError(format("invalid argument. Third argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          }
          if (end > len) {
            end = len;
          }
        } else {
          end = len;
        }
      } else {
        start = 0;
        end = len;
      }
      re = real(value);
      im = imag(value);
      for (i = start; i < end; i++) {
        idx = 2 * i;
        buf[idx] = re;
        buf[idx + 1] = im;
      }
      return this;
    });
    setReadOnly(Complex128Array.prototype, "filter", function filter(predicate, thisArg) {
      var buf;
      var out;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      out = [];
      for (i = 0; i < this._length; i++) {
        z = getComplex128(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          out.push(z);
        }
      }
      return new this.constructor(out);
    });
    setReadOnly(Complex128Array.prototype, "find", function find(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        z = getComplex128(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return z;
        }
      }
    });
    setReadOnly(Complex128Array.prototype, "findIndex", function findIndex(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        z = getComplex128(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex128Array.prototype, "findLast", function findLast(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = this._length - 1; i >= 0; i--) {
        z = getComplex128(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return z;
        }
      }
    });
    setReadOnly(Complex128Array.prototype, "findLastIndex", function findLastIndex(predicate, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = this._length - 1; i >= 0; i--) {
        z = getComplex128(buf, i);
        if (predicate.call(thisArg, z, i, this)) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex128Array.prototype, "forEach", function forEach(fcn, thisArg) {
      var buf;
      var i;
      var z;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(fcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", fcn));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        z = getComplex128(buf, i);
        fcn.call(thisArg, z, i, this);
      }
    });
    setReadOnly(Complex128Array.prototype, "get", function get(idx) {
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isNonNegativeInteger(idx)) {
        throw new TypeError(format("invalid argument. Must provide a nonnegative integer. Value: `%s`.", idx));
      }
      if (idx >= this._length) {
        return;
      }
      return getComplex128(this._buffer, idx);
    });
    setReadOnlyAccessor(Complex128Array.prototype, "length", function get() {
      return this._length;
    });
    setReadOnly(Complex128Array.prototype, "includes", function includes(searchElement, fromIndex) {
      var buf;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(searchElement)) {
        throw new TypeError(format("invalid argument. First argument must be a complex number. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex < 0) {
          fromIndex += this._length;
          if (fromIndex < 0) {
            fromIndex = 0;
          }
        }
      } else {
        fromIndex = 0;
      }
      re = real(searchElement);
      im = imag(searchElement);
      buf = this._buffer;
      for (i = fromIndex; i < this._length; i++) {
        idx = 2 * i;
        if (re === buf[idx] && im === buf[idx + 1]) {
          return true;
        }
      }
      return false;
    });
    setReadOnly(Complex128Array.prototype, "indexOf", function indexOf(searchElement, fromIndex) {
      var buf;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(searchElement)) {
        throw new TypeError(format("invalid argument. First argument must be a complex number. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex < 0) {
          fromIndex += this._length;
          if (fromIndex < 0) {
            fromIndex = 0;
          }
        }
      } else {
        fromIndex = 0;
      }
      re = real(searchElement);
      im = imag(searchElement);
      buf = this._buffer;
      for (i = fromIndex; i < this._length; i++) {
        idx = 2 * i;
        if (re === buf[idx] && im === buf[idx + 1]) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex128Array.prototype, "join", function join(separator) {
      var out;
      var buf;
      var sep;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (arguments.length === 0) {
        sep = ",";
      } else if (isString(separator)) {
        sep = separator;
      } else {
        throw new TypeError(format("invalid argument. First argument must be a string. Value: `%s`.", separator));
      }
      out = [];
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        out.push(getComplex128(buf, i).toString());
      }
      return out.join(sep);
    });
    setReadOnly(Complex128Array.prototype, "keys", function keys() {
      var self2;
      var iter;
      var len;
      var FLG;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      self2 = this;
      len = this._length;
      i = -1;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        return {
          "value": i,
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.keys();
      }
    });
    setReadOnly(Complex128Array.prototype, "lastIndexOf", function lastIndexOf(searchElement, fromIndex) {
      var buf;
      var idx;
      var re;
      var im;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isComplexLike(searchElement)) {
        throw new TypeError(format("invalid argument. First argument must be a complex number. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex >= this._length) {
          fromIndex = this._length - 1;
        } else if (fromIndex < 0) {
          fromIndex += this._length;
        }
      } else {
        fromIndex = this._length - 1;
      }
      re = real(searchElement);
      im = imag(searchElement);
      buf = this._buffer;
      for (i = fromIndex; i >= 0; i--) {
        idx = 2 * i;
        if (re === buf[idx] && im === buf[idx + 1]) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(Complex128Array.prototype, "map", function map(fcn, thisArg) {
      var outbuf;
      var buf;
      var out;
      var i;
      var v;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(fcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", fcn));
      }
      buf = this._buffer;
      out = new this.constructor(this._length);
      outbuf = out._buffer;
      for (i = 0; i < this._length; i++) {
        v = fcn.call(thisArg, getComplex128(buf, i), i, this);
        if (isComplexLike(v)) {
          outbuf[2 * i] = real(v);
          outbuf[2 * i + 1] = imag(v);
        } else if (isArrayLikeObject(v) && v.length === 2) {
          outbuf[2 * i] = v[0];
          outbuf[2 * i + 1] = v[1];
        } else {
          throw new TypeError(format("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.", v));
        }
      }
      return out;
    });
    setReadOnly(Complex128Array.prototype, "reduce", function reduce(reducer, initialValue) {
      var buf;
      var acc;
      var len;
      var v;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(reducer)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", reducer));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        acc = initialValue;
        i = 0;
      } else {
        if (len === 0) {
          throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");
        }
        acc = getComplex128(buf, 0);
        i = 1;
      }
      for (; i < len; i++) {
        v = getComplex128(buf, i);
        acc = reducer(acc, v, i, this);
      }
      return acc;
    });
    setReadOnly(Complex128Array.prototype, "reduceRight", function reduceRight(reducer, initialValue) {
      var buf;
      var acc;
      var len;
      var v;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(reducer)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", reducer));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        acc = initialValue;
        i = len - 1;
      } else {
        if (len === 0) {
          throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");
        }
        acc = getComplex128(buf, len - 1);
        i = len - 2;
      }
      for (; i >= 0; i--) {
        v = getComplex128(buf, i);
        acc = reducer(acc, v, i, this);
      }
      return acc;
    });
    setReadOnly(Complex128Array.prototype, "reverse", function reverse() {
      var buf;
      var tmp;
      var len;
      var N;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      len = this._length;
      buf = this._buffer;
      N = floor(len / 2);
      for (i = 0; i < N; i++) {
        j = len - i - 1;
        tmp = buf[2 * i];
        buf[2 * i] = buf[2 * j];
        buf[2 * j] = tmp;
        tmp = buf[2 * i + 1];
        buf[2 * i + 1] = buf[2 * j + 1];
        buf[2 * j + 1] = tmp;
      }
      return this;
    });
    setReadOnly(Complex128Array.prototype, "set", function set(value) {
      var sbuf;
      var idx;
      var buf;
      var tmp;
      var flg;
      var N;
      var v;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      buf = this._buffer;
      if (arguments.length > 1) {
        idx = arguments[1];
        if (!isNonNegativeInteger(idx)) {
          throw new TypeError(format("invalid argument. Index argument must be a nonnegative integer. Value: `%s`.", idx));
        }
      } else {
        idx = 0;
      }
      if (isComplexLike(value)) {
        if (idx >= this._length) {
          throw new RangeError(format("invalid argument. Index argument is out-of-bounds. Value: `%u`.", idx));
        }
        idx *= 2;
        buf[idx] = real(value);
        buf[idx + 1] = imag(value);
        return;
      }
      if (isComplexArray(value)) {
        N = value._length;
        if (idx + N > this._length) {
          throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");
        }
        sbuf = value._buffer;
        j = buf.byteOffset + idx * BYTES_PER_ELEMENT;
        if (sbuf.buffer === buf.buffer && (sbuf.byteOffset < j && sbuf.byteOffset + sbuf.byteLength > j)) {
          tmp = new Float64Array2(sbuf.length);
          for (i = 0; i < sbuf.length; i++) {
            tmp[i] = sbuf[i];
          }
          sbuf = tmp;
        }
        idx *= 2;
        j = 0;
        for (i = 0; i < N; i++) {
          buf[idx] = sbuf[j];
          buf[idx + 1] = sbuf[j + 1];
          idx += 2;
          j += 2;
        }
        return;
      }
      if (isCollection(value)) {
        N = value.length;
        for (i = 0; i < N; i++) {
          if (!isComplexLike(value[i])) {
            flg = true;
            break;
          }
        }
        if (flg) {
          if (!isEven(N)) {
            throw new RangeError(format("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.", N));
          }
          if (idx + N / 2 > this._length) {
            throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");
          }
          sbuf = value;
          j = buf.byteOffset + idx * BYTES_PER_ELEMENT;
          if (sbuf.buffer === buf.buffer && (sbuf.byteOffset < j && sbuf.byteOffset + sbuf.byteLength > j)) {
            tmp = new Float64Array2(N);
            for (i = 0; i < N; i++) {
              tmp[i] = sbuf[i];
            }
            sbuf = tmp;
          }
          idx *= 2;
          N /= 2;
          j = 0;
          for (i = 0; i < N; i++) {
            buf[idx] = sbuf[j];
            buf[idx + 1] = sbuf[j + 1];
            idx += 2;
            j += 2;
          }
          return;
        }
        if (idx + N > this._length) {
          throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");
        }
        idx *= 2;
        for (i = 0; i < N; i++) {
          v = value[i];
          buf[idx] = real(v);
          buf[idx + 1] = imag(v);
          idx += 2;
        }
        return;
      }
      throw new TypeError(format("invalid argument. First argument must be either a complex number, an array-like object, or a complex number array. Value: `%s`.", value));
    });
    setReadOnly(Complex128Array.prototype, "slice", function slice(start, end) {
      var outlen;
      var outbuf;
      var out;
      var idx;
      var buf;
      var len;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length === 0) {
        start = 0;
        end = len;
      } else {
        if (!isInteger(start)) {
          throw new TypeError(format("invalid argument. First argument must be an integer. Value: `%s`.", start));
        }
        if (start < 0) {
          start += len;
          if (start < 0) {
            start = 0;
          }
        }
        if (arguments.length === 1) {
          end = len;
        } else {
          if (!isInteger(end)) {
            throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          } else if (end > len) {
            end = len;
          }
        }
      }
      if (start < end) {
        outlen = end - start;
      } else {
        outlen = 0;
      }
      out = new this.constructor(outlen);
      outbuf = out._buffer;
      for (i = 0; i < outlen; i++) {
        idx = 2 * (i + start);
        outbuf[2 * i] = buf[idx];
        outbuf[2 * i + 1] = buf[idx + 1];
      }
      return out;
    });
    setReadOnly(Complex128Array.prototype, "some", function some(predicate, thisArg) {
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        if (predicate.call(thisArg, getComplex128(buf, i), i, this)) {
          return true;
        }
      }
      return false;
    });
    setReadOnly(Complex128Array.prototype, "sort", function sort(compareFcn) {
      var tmp;
      var buf;
      var len;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(compareFcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", compareFcn));
      }
      buf = this._buffer;
      len = this._length;
      tmp = [];
      for (i = 0; i < len; i++) {
        tmp.push(getComplex128(buf, i));
      }
      tmp.sort(compareFcn);
      for (i = 0; i < len; i++) {
        j = 2 * i;
        buf[j] = real(tmp[i]);
        buf[j + 1] = imag(tmp[i]);
      }
      return this;
    });
    setReadOnly(Complex128Array.prototype, "subarray", function subarray(begin, end) {
      var offset;
      var buf;
      var len;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length === 0) {
        begin = 0;
        end = len;
      } else {
        if (!isInteger(begin)) {
          throw new TypeError(format("invalid argument. First argument must be an integer. Value: `%s`.", begin));
        }
        if (begin < 0) {
          begin += len;
          if (begin < 0) {
            begin = 0;
          }
        }
        if (arguments.length === 1) {
          end = len;
        } else {
          if (!isInteger(end)) {
            throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          } else if (end > len) {
            end = len;
          }
        }
      }
      if (begin >= len) {
        len = 0;
        offset = buf.byteLength;
      } else if (begin >= end) {
        len = 0;
        offset = buf.byteOffset + begin * BYTES_PER_ELEMENT;
      } else {
        len = end - begin;
        offset = buf.byteOffset + begin * BYTES_PER_ELEMENT;
      }
      return new this.constructor(buf.buffer, offset, len < 0 ? 0 : len);
    });
    setReadOnly(Complex128Array.prototype, "toLocaleString", function toLocaleString(locales, options) {
      var opts;
      var loc;
      var out;
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (arguments.length === 0) {
        loc = [];
      } else if (isString(locales) || isStringArray(locales)) {
        loc = locales;
      } else {
        throw new TypeError(format("invalid argument. First argument must be a string or an array of strings. Value: `%s`.", locales));
      }
      if (arguments.length < 2) {
        opts = {};
      } else if (isObject(options)) {
        opts = options;
      } else {
        throw new TypeError(format("invalid argument. Options argument must be an object. Value: `%s`.", options));
      }
      buf = this._buffer;
      out = [];
      for (i = 0; i < this._length; i++) {
        out.push(getComplex128(buf, i).toLocaleString(loc, opts));
      }
      return out.join(",");
    });
    setReadOnly(Complex128Array.prototype, "toReversed", function toReversed() {
      var outbuf;
      var out;
      var len;
      var buf;
      var i;
      var j;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      len = this._length;
      out = new this.constructor(len);
      buf = this._buffer;
      outbuf = out._buffer;
      for (i = 0; i < len; i++) {
        j = len - i - 1;
        outbuf[2 * i] = buf[2 * j];
        outbuf[2 * i + 1] = buf[2 * j + 1];
      }
      return out;
    });
    setReadOnly(Complex128Array.prototype, "toSorted", function toSorted(compareFcn) {
      var tmp;
      var buf;
      var len;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isFunction(compareFcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", compareFcn));
      }
      buf = this._buffer;
      len = this._length;
      tmp = [];
      for (i = 0; i < len; i++) {
        tmp.push(getComplex128(buf, i));
      }
      tmp.sort(compareFcn);
      return new Complex128Array(tmp);
    });
    setReadOnly(Complex128Array.prototype, "toString", function toString() {
      var out;
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      out = [];
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        out.push(getComplex128(buf, i).toString());
      }
      return out.join(",");
    });
    setReadOnly(Complex128Array.prototype, "values", function values() {
      var iter;
      var self2;
      var len;
      var FLG;
      var buf;
      var i;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      self2 = this;
      buf = this._buffer;
      len = this._length;
      i = -1;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        return {
          "value": getComplex128(buf, i),
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.values();
      }
    });
    setReadOnly(Complex128Array.prototype, "with", function copyWith(index, value) {
      var buf;
      var out;
      var len;
      if (!isComplexArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a complex number array.");
      }
      if (!isInteger(index)) {
        throw new TypeError(format("invalid argument. First argument must be an integer. Value: `%s`.", index));
      }
      len = this._length;
      if (index < 0) {
        index += len;
      }
      if (index < 0 || index >= len) {
        throw new RangeError(format("invalid argument. Index argument is out-of-bounds. Value: `%s`.", index));
      }
      if (!isComplexLike(value)) {
        throw new TypeError(format("invalid argument. Second argument must be a complex number. Value: `%s`.", value));
      }
      out = new this.constructor(this._buffer);
      buf = out._buffer;
      buf[2 * index] = real(value);
      buf[2 * index + 1] = imag(value);
      return out;
    });
    module.exports = Complex128Array;
  }
});

// node_modules/@stdlib/array/complex128/lib/index.js
var require_lib140 = __commonJS({
  "node_modules/@stdlib/array/complex128/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main125();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/bool/lib/from_iterator.js
var require_from_iterator3 = __commonJS({
  "node_modules/@stdlib/array/bool/lib/from_iterator.js"(exports, module) {
    "use strict";
    var Boolean2 = require_lib15();
    function fromIterator(it) {
      var out;
      var v;
      out = [];
      while (true) {
        v = it.next();
        if (v.done) {
          break;
        }
        out.push(Boolean2(v.value));
      }
      return out;
    }
    module.exports = fromIterator;
  }
});

// node_modules/@stdlib/array/bool/lib/from_iterator_map.js
var require_from_iterator_map3 = __commonJS({
  "node_modules/@stdlib/array/bool/lib/from_iterator_map.js"(exports, module) {
    "use strict";
    var Boolean2 = require_lib15();
    function fromIteratorMap(it, clbk, thisArg) {
      var out;
      var v;
      var i;
      out = [];
      i = -1;
      while (true) {
        v = it.next();
        if (v.done) {
          break;
        }
        i += 1;
        out.push(Boolean2(clbk.call(thisArg, v.value, i)));
      }
      return out;
    }
    module.exports = fromIteratorMap;
  }
});

// node_modules/@stdlib/array/bool/lib/from_array.js
var require_from_array3 = __commonJS({
  "node_modules/@stdlib/array/bool/lib/from_array.js"(exports, module) {
    "use strict";
    var Boolean2 = require_lib15();
    function fromArray(buf, arr) {
      var len;
      var i;
      len = arr.length;
      for (i = 0; i < len; i++) {
        buf[i] = Boolean2(arr[i]);
      }
      return buf;
    }
    module.exports = fromArray;
  }
});

// node_modules/@stdlib/array/bool/lib/main.js
var require_main126 = __commonJS({
  "node_modules/@stdlib/array/bool/lib/main.js"(exports, module) {
    "use strict";
    var isNonNegativeInteger = require_lib123().isPrimitive;
    var isCollection = require_lib71();
    var isArrayBuffer = require_lib48();
    var isObject = require_lib124();
    var isFunction = require_lib35();
    var isBoolean = require_lib16().isPrimitive;
    var isInteger = require_lib65().isPrimitive;
    var isString = require_lib26().isPrimitive;
    var isStringArray = require_lib125().primitives;
    var hasIteratorSymbolSupport = require_lib133();
    var ITERATOR_SYMBOL = require_lib134();
    var setReadOnly = require_lib5();
    var setReadOnlyAccessor = require_lib18();
    var Uint8Array2 = require_lib42();
    var Boolean2 = require_lib15();
    var getter = require_lib86();
    var floor = require_lib6();
    var accessorGetter = require_lib84();
    var format = require_lib3();
    var fromIterator = require_from_iterator3();
    var fromIteratorMap = require_from_iterator_map3();
    var fromArray = require_from_array3();
    var BYTES_PER_ELEMENT = Uint8Array2.BYTES_PER_ELEMENT;
    var HAS_ITERATOR_SYMBOL = hasIteratorSymbolSupport();
    function isBooleanArray(value) {
      return typeof value === "object" && value !== null && value.constructor.name === "BooleanArray" && value.BYTES_PER_ELEMENT === BYTES_PER_ELEMENT;
    }
    function isBooleanArrayConstructor(value) {
      return value === BooleanArray;
    }
    function BooleanArray() {
      var byteOffset;
      var nargs;
      var buf;
      var len;
      var arg;
      nargs = arguments.length;
      if (!(this instanceof BooleanArray)) {
        if (nargs === 0) {
          return new BooleanArray();
        }
        if (nargs === 1) {
          return new BooleanArray(arguments[0]);
        }
        if (nargs === 2) {
          return new BooleanArray(arguments[0], arguments[1]);
        }
        return new BooleanArray(arguments[0], arguments[1], arguments[2]);
      }
      if (nargs === 0) {
        buf = new Uint8Array2(0);
      } else if (nargs === 1) {
        arg = arguments[0];
        if (isNonNegativeInteger(arg)) {
          buf = new Uint8Array2(arg);
        } else if (isCollection(arg)) {
          buf = fromArray(new Uint8Array2(arg.length), arg);
        } else if (isArrayBuffer(arg)) {
          buf = new Uint8Array2(arg);
        } else if (isObject(arg)) {
          if (HAS_ITERATOR_SYMBOL === false) {
            throw new TypeError(format("invalid argument. Environment lacks Symbol.iterator support. Must provide a length, ArrayBuffer, typed array, or array-like object. Value: `%s`.", arg));
          }
          if (!isFunction(arg[ITERATOR_SYMBOL])) {
            throw new TypeError(format("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", arg));
          }
          buf = arg[ITERATOR_SYMBOL]();
          if (!isFunction(buf.next)) {
            throw new TypeError(format("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", arg));
          }
          buf = new Uint8Array2(fromIterator(buf));
        } else {
          throw new TypeError(format("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.", arg));
        }
      } else {
        buf = arguments[0];
        if (!isArrayBuffer(buf)) {
          throw new TypeError(format("invalid argument. First argument must be an ArrayBuffer. Value: `%s`.", buf));
        }
        byteOffset = arguments[1];
        if (!isNonNegativeInteger(byteOffset)) {
          throw new TypeError(format("invalid argument. Byte offset must be a nonnegative integer. Value: `%s`.", byteOffset));
        }
        if (nargs === 2) {
          buf = new Uint8Array2(buf, byteOffset);
        } else {
          len = arguments[2];
          if (!isNonNegativeInteger(len)) {
            throw new TypeError(format("invalid argument. Length must be a nonnegative integer. Value: `%s`.", len));
          }
          if (len * BYTES_PER_ELEMENT > buf.byteLength - byteOffset) {
            throw new RangeError(format("invalid arguments. ArrayBuffer has insufficient capacity. Either decrease the array length or provide a bigger buffer. Minimum capacity: `%u`.", len * BYTES_PER_ELEMENT));
          }
          buf = new Uint8Array2(buf, byteOffset, len);
        }
      }
      setReadOnly(this, "_buffer", buf);
      setReadOnly(this, "_length", buf.length);
      return this;
    }
    setReadOnly(BooleanArray, "BYTES_PER_ELEMENT", BYTES_PER_ELEMENT);
    setReadOnly(BooleanArray, "name", "BooleanArray");
    setReadOnly(BooleanArray, "from", function from(src) {
      var thisArg;
      var nargs;
      var clbk;
      var out;
      var buf;
      var tmp;
      var get;
      var len;
      var i;
      if (!isFunction(this)) {
        throw new TypeError("invalid invocation. `this` context must be a constructor.");
      }
      if (!isBooleanArrayConstructor(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      nargs = arguments.length;
      if (nargs > 1) {
        clbk = arguments[1];
        if (!isFunction(clbk)) {
          throw new TypeError(format("invalid argument. Second argument must be a function. Value: `%s`.", clbk));
        }
        if (nargs > 2) {
          thisArg = arguments[2];
        }
      }
      if (isCollection(src)) {
        if (clbk) {
          len = src.length;
          if (src.get && src.set) {
            get = accessorGetter("default");
          } else {
            get = getter("default");
          }
          out = new this(len);
          buf = out._buffer;
          for (i = 0; i < len; i++) {
            buf[i] = Boolean2(clbk.call(thisArg, get(src, i), i));
          }
          return out;
        }
        return new this(src);
      }
      if (isObject(src) && HAS_ITERATOR_SYMBOL && isFunction(src[ITERATOR_SYMBOL])) {
        buf = src[ITERATOR_SYMBOL]();
        if (!isFunction(buf.next)) {
          throw new TypeError(format("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.", src));
        }
        if (clbk) {
          tmp = fromIteratorMap(buf, clbk, thisArg);
        } else {
          tmp = fromIterator(buf);
        }
        len = tmp.length;
        out = new this(len);
        buf = out._buffer;
        for (i = 0; i < len; i++) {
          buf[i] = tmp[i];
        }
        return out;
      }
      throw new TypeError(format("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.", src));
    });
    setReadOnly(BooleanArray, "of", function of() {
      var args;
      var i;
      if (!isFunction(this)) {
        throw new TypeError("invalid invocation. `this` context must be a constructor.");
      }
      if (!isBooleanArrayConstructor(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      args = [];
      for (i = 0; i < arguments.length; i++) {
        args.push(arguments[i]);
      }
      return new this(args);
    });
    setReadOnly(BooleanArray.prototype, "at", function at(idx) {
      var buf;
      var len;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isInteger(idx)) {
        throw new TypeError(format("invalid argument. Must provide an integer. Value: `%s`.", idx));
      }
      len = this._length;
      buf = this._buffer;
      if (idx < 0) {
        idx += len;
      }
      if (idx < 0 || idx >= len) {
        return;
      }
      return Boolean2(buf[idx]);
    });
    setReadOnlyAccessor(BooleanArray.prototype, "buffer", function get() {
      return this._buffer.buffer;
    });
    setReadOnlyAccessor(BooleanArray.prototype, "byteLength", function get() {
      return this._buffer.byteLength;
    });
    setReadOnlyAccessor(BooleanArray.prototype, "byteOffset", function get() {
      return this._buffer.byteOffset;
    });
    setReadOnly(BooleanArray.prototype, "BYTES_PER_ELEMENT", BooleanArray.BYTES_PER_ELEMENT);
    setReadOnly(BooleanArray.prototype, "copyWithin", function copyWithin(target, start) {
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (arguments.length === 2) {
        this._buffer.copyWithin(target, start);
      } else {
        this._buffer.copyWithin(target, start, arguments[2]);
      }
      return this;
    });
    setReadOnly(BooleanArray.prototype, "entries", function entries() {
      var self2;
      var iter;
      var len;
      var buf;
      var FLG;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      self2 = this;
      buf = this._buffer;
      len = this._length;
      i = -1;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        return {
          "value": [i, Boolean2(buf[i])],
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.entries();
      }
    });
    setReadOnly(BooleanArray.prototype, "every", function every(predicate, thisArg) {
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        if (!predicate.call(thisArg, Boolean2(buf[i]), i, this)) {
          return false;
        }
      }
      return true;
    });
    setReadOnly(BooleanArray.prototype, "fill", function fill(value, start, end) {
      var buf;
      var len;
      var val;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isBoolean(value)) {
        throw new TypeError(format("invalid argument. First argument must be a boolean. Value: `%s`.", value));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        if (!isInteger(start)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", start));
        }
        if (start < 0) {
          start += len;
          if (start < 0) {
            start = 0;
          }
        }
        if (arguments.length > 2) {
          if (!isInteger(end)) {
            throw new TypeError(format("invalid argument. Third argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          }
          if (end > len) {
            end = len;
          }
        } else {
          end = len;
        }
      } else {
        start = 0;
        end = len;
      }
      if (value) {
        val = 1;
      } else {
        val = 0;
      }
      for (i = start; i < end; i++) {
        buf[i] = val;
      }
      return this;
    });
    setReadOnly(BooleanArray.prototype, "filter", function filter(predicate, thisArg) {
      var buf;
      var out;
      var i;
      var v;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      out = [];
      for (i = 0; i < this._length; i++) {
        v = Boolean2(buf[i]);
        if (predicate.call(thisArg, v, i, this)) {
          out.push(v);
        }
      }
      return new this.constructor(out);
    });
    setReadOnly(BooleanArray.prototype, "find", function find(predicate, thisArg) {
      var buf;
      var v;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        v = Boolean2(buf[i]);
        if (predicate.call(thisArg, v, i, this)) {
          return v;
        }
      }
    });
    setReadOnly(BooleanArray.prototype, "findIndex", function findIndex(predicate, thisArg) {
      var buf;
      var v;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        v = Boolean2(buf[i]);
        if (predicate.call(thisArg, v, i, this)) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(BooleanArray.prototype, "findLast", function findLast(predicate, thisArg) {
      var buf;
      var v;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = this._length - 1; i >= 0; i--) {
        v = Boolean2(buf[i]);
        if (predicate.call(thisArg, v, i, this)) {
          return v;
        }
      }
    });
    setReadOnly(BooleanArray.prototype, "findLastIndex", function findLastIndex(predicate, thisArg) {
      var buf;
      var v;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = this._length - 1; i >= 0; i--) {
        v = Boolean2(buf[i]);
        if (predicate.call(thisArg, v, i, this)) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(BooleanArray.prototype, "forEach", function forEach(fcn, thisArg) {
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(fcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", fcn));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        fcn.call(thisArg, Boolean2(buf[i]), i, this);
      }
    });
    setReadOnly(BooleanArray.prototype, "get", function get(idx) {
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isNonNegativeInteger(idx)) {
        throw new TypeError(format("invalid argument. Must provide a nonnegative integer. Value: `%s`.", idx));
      }
      if (idx >= this._length) {
        return;
      }
      return Boolean2(this._buffer[idx]);
    });
    setReadOnly(BooleanArray.prototype, "includes", function includes(searchElement, fromIndex) {
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isBoolean(searchElement)) {
        throw new TypeError(format("invalid argument. First argument must be a boolean. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex < 0) {
          fromIndex += this._length;
          if (fromIndex < 0) {
            fromIndex = 0;
          }
        }
      } else {
        fromIndex = 0;
      }
      buf = this._buffer;
      for (i = fromIndex; i < this._length; i++) {
        if (searchElement === Boolean2(buf[i])) {
          return true;
        }
      }
      return false;
    });
    setReadOnly(BooleanArray.prototype, "indexOf", function indexOf(searchElement, fromIndex) {
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isBoolean(searchElement)) {
        throw new TypeError(format("invalid argument. First argument must be a boolean. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex < 0) {
          fromIndex += this._length;
          if (fromIndex < 0) {
            fromIndex = 0;
          }
        }
      } else {
        fromIndex = 0;
      }
      buf = this._buffer;
      for (i = fromIndex; i < this._length; i++) {
        if (searchElement === Boolean2(buf[i])) {
          return i;
        }
      }
      return -1;
    });
    setReadOnly(BooleanArray.prototype, "join", function join(separator) {
      var buf;
      var out;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (arguments.length > 0) {
        if (!isString(separator)) {
          throw new TypeError(format("invalid argument. First argument must be a string. Value: `%s`.", separator));
        }
      } else {
        separator = ",";
      }
      buf = this._buffer;
      out = [];
      for (i = 0; i < this._length; i++) {
        if (buf[i]) {
          out.push("true");
        } else {
          out.push("false");
        }
      }
      return out.join(separator);
    });
    setReadOnly(BooleanArray.prototype, "keys", function keys() {
      var self2;
      var iter;
      var len;
      var FLG;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      self2 = this;
      len = this._length;
      i = -1;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        return {
          "value": i,
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.keys();
      }
    });
    setReadOnly(BooleanArray.prototype, "lastIndexOf", function lastIndexOf(searchElement, fromIndex) {
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isBoolean(searchElement)) {
        throw new TypeError(format("invalid argument. First argument must be a boolean. Value: `%s`.", searchElement));
      }
      if (arguments.length > 1) {
        if (!isInteger(fromIndex)) {
          throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", fromIndex));
        }
        if (fromIndex >= this._length) {
          fromIndex = this._length - 1;
        } else if (fromIndex < 0) {
          fromIndex += this._length;
        }
      } else {
        fromIndex = this._length - 1;
      }
      buf = this._buffer;
      for (i = fromIndex; i >= 0; i--) {
        if (searchElement === Boolean2(buf[i])) {
          return i;
        }
      }
      return -1;
    });
    setReadOnlyAccessor(BooleanArray.prototype, "length", function get() {
      return this._length;
    });
    setReadOnly(BooleanArray.prototype, "map", function map(fcn, thisArg) {
      var outbuf;
      var out;
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(fcn)) {
        throw new TypeError("invalid argument. First argument must be a function. Value: `%s`.", fcn);
      }
      buf = this._buffer;
      out = new this.constructor(this._length);
      outbuf = out._buffer;
      for (i = 0; i < this._length; i++) {
        outbuf[i] = Boolean2(fcn.call(thisArg, Boolean2(buf[i]), i, this));
      }
      return out;
    });
    setReadOnly(BooleanArray.prototype, "reduce", function reduce(reducer, initialValue) {
      var buf;
      var len;
      var acc;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(reducer)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", reducer));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        acc = initialValue;
        i = 0;
      } else {
        if (len === 0) {
          throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");
        }
        acc = Boolean2(buf[0]);
        i = 1;
      }
      for (; i < len; i++) {
        acc = reducer(acc, Boolean2(buf[i]), i, this);
      }
      return acc;
    });
    setReadOnly(BooleanArray.prototype, "reduceRight", function reduceRight(reducer, initialValue) {
      var buf;
      var len;
      var acc;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(reducer)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", reducer));
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length > 1) {
        acc = initialValue;
        i = len - 1;
      } else {
        if (len === 0) {
          throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");
        }
        acc = Boolean2(buf[len - 1]);
        i = len - 2;
      }
      for (; i >= 0; i--) {
        acc = reducer(acc, Boolean2(buf[i]), i, this);
      }
      return acc;
    });
    setReadOnly(BooleanArray.prototype, "reverse", function reverse() {
      var buf;
      var tmp;
      var len;
      var N;
      var i;
      var j;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      buf = this._buffer;
      len = this._length;
      N = floor(len / 2);
      for (i = 0; i < N; i++) {
        j = len - i - 1;
        tmp = buf[i];
        buf[i] = buf[j];
        buf[j] = tmp;
      }
      return this;
    });
    setReadOnly(BooleanArray.prototype, "set", function set(value) {
      var sbuf;
      var idx;
      var buf;
      var tmp;
      var N;
      var i;
      var j;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      buf = this._buffer;
      if (arguments.length > 1) {
        idx = arguments[1];
        if (!isNonNegativeInteger(idx)) {
          throw new TypeError(format("invalid argument. Index argument must be a nonnegative integer. Value: `%s`.", idx));
        }
      } else {
        idx = 0;
      }
      if (isCollection(value)) {
        N = value.length;
        if (idx + N > this._length) {
          throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");
        }
        if (isBooleanArray(value)) {
          sbuf = value._buffer;
        } else {
          sbuf = value;
        }
        j = buf.byteOffset + idx * BYTES_PER_ELEMENT;
        if (sbuf.buffer === buf.buffer && (sbuf.byteOffset < j && sbuf.byteOffset + sbuf.byteLength > j)) {
          tmp = new Uint8Array2(sbuf.length);
          for (i = 0; i < sbuf.length; i++) {
            tmp[i] = sbuf[i];
          }
          sbuf = tmp;
        }
        for (i = 0; i < N; idx++, i++) {
          buf[idx] = sbuf[i] ? 1 : 0;
        }
        return;
      }
      if (idx >= this._length) {
        throw new RangeError(format("invalid argument. Index argument is out-of-bounds. Value: `%u`.", idx));
      }
      buf[idx] = value ? 1 : 0;
    });
    setReadOnly(BooleanArray.prototype, "slice", function slice(begin, end) {
      var outlen;
      var outbuf;
      var out;
      var buf;
      var len;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length === 0) {
        begin = 0;
        end = len;
      } else {
        if (!isInteger(begin)) {
          throw new TypeError(format("invalid argument. First argument must be an integer. Value: `%s`.", begin));
        }
        if (begin < 0) {
          begin += len;
          if (begin < 0) {
            begin = 0;
          }
        }
        if (arguments.length === 1) {
          end = len;
        } else {
          if (!isInteger(end)) {
            throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          } else if (end > len) {
            end = len;
          }
        }
      }
      if (begin < end) {
        outlen = end - begin;
      } else {
        outlen = 0;
      }
      out = new this.constructor(outlen);
      outbuf = out._buffer;
      for (i = 0; i < outlen; i++) {
        outbuf[i] = buf[i + begin];
      }
      return out;
    });
    setReadOnly(BooleanArray.prototype, "some", function some(predicate, thisArg) {
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isFunction(predicate)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", predicate));
      }
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        if (predicate.call(thisArg, Boolean2(buf[i]), i, this)) {
          return true;
        }
      }
      return false;
    });
    setReadOnly(BooleanArray.prototype, "sort", function sort(compareFcn) {
      var buf;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      buf = this._buffer;
      if (arguments.length === 0) {
        buf.sort();
        return this;
      }
      if (!isFunction(compareFcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", compareFcn));
      }
      buf.sort(compare);
      return this;
      function compare(a, b) {
        return compareFcn(Boolean2(a), Boolean2(b));
      }
    });
    setReadOnly(BooleanArray.prototype, "subarray", function subarray(begin, end) {
      var offset;
      var buf;
      var len;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      buf = this._buffer;
      len = this._length;
      if (arguments.length === 0) {
        begin = 0;
        end = len;
      } else {
        if (!isInteger(begin)) {
          throw new TypeError(format("invalid argument. First argument must be an integer. Value: `%s`.", begin));
        }
        if (begin < 0) {
          begin += len;
          if (begin < 0) {
            begin = 0;
          }
        }
        if (arguments.length === 1) {
          end = len;
        } else {
          if (!isInteger(end)) {
            throw new TypeError(format("invalid argument. Second argument must be an integer. Value: `%s`.", end));
          }
          if (end < 0) {
            end += len;
            if (end < 0) {
              end = 0;
            }
          } else if (end > len) {
            end = len;
          }
        }
      }
      if (begin >= len) {
        len = 0;
        offset = buf.byteLength;
      } else if (begin >= end) {
        len = 0;
        offset = buf.byteOffset + begin * BYTES_PER_ELEMENT;
      } else {
        len = end - begin;
        offset = buf.byteOffset + begin * BYTES_PER_ELEMENT;
      }
      return new this.constructor(buf.buffer, offset, len < 0 ? 0 : len);
    });
    setReadOnly(BooleanArray.prototype, "toLocaleString", function toLocaleString(locales, options) {
      var opts;
      var loc;
      var out;
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (arguments.length === 0) {
        loc = [];
      } else if (isString(locales) || isStringArray(locales)) {
        loc = locales;
      } else {
        throw new TypeError(format("invalid argument. First argument must be a string or an array of strings. Value: `%s`.", locales));
      }
      if (arguments.length < 2) {
        opts = {};
      } else if (isObject(options)) {
        opts = options;
      } else {
        throw new TypeError(format("invalid argument. Options argument must be an object. Value: `%s`.", options));
      }
      buf = this._buffer;
      out = [];
      for (i = 0; i < this._length; i++) {
        out.push(Boolean2(buf[i]).toLocaleString(loc, opts));
      }
      return out.join(",");
    });
    setReadOnly(BooleanArray.prototype, "toReversed", function toReversed() {
      var outbuf;
      var out;
      var len;
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      len = this._length;
      out = new this.constructor(len);
      buf = this._buffer;
      outbuf = out._buffer;
      for (i = 0; i < len; i++) {
        outbuf[i] = buf[len - i - 1];
      }
      return out;
    });
    setReadOnly(BooleanArray.prototype, "toSorted", function toSorted(compareFcn) {
      var outbuf;
      var out;
      var len;
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      len = this._length;
      out = new this.constructor(len);
      buf = this._buffer;
      outbuf = out._buffer;
      for (i = 0; i < len; i++) {
        outbuf[i] = buf[i];
      }
      if (arguments.length === 0) {
        outbuf.sort();
        return out;
      }
      if (!isFunction(compareFcn)) {
        throw new TypeError(format("invalid argument. First argument must be a function. Value: `%s`.", compareFcn));
      }
      outbuf.sort(compare);
      return out;
      function compare(a, b) {
        return compareFcn(Boolean2(a), Boolean2(b));
      }
    });
    setReadOnly(BooleanArray.prototype, "toString", function toString() {
      var out;
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      out = [];
      buf = this._buffer;
      for (i = 0; i < this._length; i++) {
        if (buf[i]) {
          out.push("true");
        } else {
          out.push("false");
        }
      }
      return out.join(",");
    });
    setReadOnly(BooleanArray.prototype, "values", function values() {
      var iter;
      var self2;
      var len;
      var FLG;
      var buf;
      var i;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      self2 = this;
      buf = this._buffer;
      len = this._length;
      i = -1;
      iter = {};
      setReadOnly(iter, "next", next);
      setReadOnly(iter, "return", end);
      if (ITERATOR_SYMBOL) {
        setReadOnly(iter, ITERATOR_SYMBOL, factory);
      }
      return iter;
      function next() {
        i += 1;
        if (FLG || i >= len) {
          return {
            "done": true
          };
        }
        return {
          "value": Boolean2(buf[i]),
          "done": false
        };
      }
      function end(value) {
        FLG = true;
        if (arguments.length) {
          return {
            "value": value,
            "done": true
          };
        }
        return {
          "done": true
        };
      }
      function factory() {
        return self2.values();
      }
    });
    setReadOnly(BooleanArray.prototype, "with", function copyWith(index, value) {
      var buf;
      var out;
      var len;
      if (!isBooleanArray(this)) {
        throw new TypeError("invalid invocation. `this` is not a boolean array.");
      }
      if (!isInteger(index)) {
        throw new TypeError(format("invalid argument. First argument must be an integer. Value: `%s`.", index));
      }
      len = this._length;
      if (index < 0) {
        index += len;
      }
      if (index < 0 || index >= len) {
        throw new RangeError(format("invalid argument. Index argument is out-of-bounds. Value: `%s`.", index));
      }
      if (!isBoolean(value)) {
        throw new TypeError(format("invalid argument. Second argument must be a boolean. Value: `%s`.", value));
      }
      out = new this.constructor(this._buffer);
      buf = out._buffer;
      if (value) {
        buf[index] = 1;
      } else {
        buf[index] = 0;
      }
      return out;
    });
    module.exports = BooleanArray;
  }
});

// node_modules/@stdlib/array/bool/lib/index.js
var require_lib141 = __commonJS({
  "node_modules/@stdlib/array/bool/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main126();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/dtype/lib/ctors.js
var require_ctors2 = __commonJS({
  "node_modules/@stdlib/array/dtype/lib/ctors.js"(exports, module) {
    "use strict";
    var Float64Array2 = require_lib51();
    var Float32Array2 = require_lib101();
    var Uint32Array2 = require_lib104();
    var Int32Array2 = require_lib109();
    var Uint16Array2 = require_lib46();
    var Int16Array2 = require_lib114();
    var Uint8Array2 = require_lib42();
    var Uint8ClampedArray2 = require_lib117();
    var Int8Array2 = require_lib122();
    var Complex64Array = require_lib139();
    var Complex128Array = require_lib140();
    var BooleanArray = require_lib141();
    var CTORS = [
      Float64Array2,
      Float32Array2,
      Int32Array2,
      Uint32Array2,
      Int16Array2,
      Uint16Array2,
      Int8Array2,
      Uint8Array2,
      Uint8ClampedArray2,
      Complex64Array,
      Complex128Array,
      BooleanArray
    ];
    module.exports = CTORS;
  }
});

// node_modules/@stdlib/array/dtype/lib/dtypes.js
var require_dtypes2 = __commonJS({
  "node_modules/@stdlib/array/dtype/lib/dtypes.js"(exports, module) {
    "use strict";
    var DTYPES = [
      "float64",
      "float32",
      "int32",
      "uint32",
      "int16",
      "uint16",
      "int8",
      "uint8",
      "uint8c",
      "complex64",
      "complex128",
      "bool"
    ];
    module.exports = DTYPES;
  }
});

// node_modules/@stdlib/array/dtype/lib/main.js
var require_main127 = __commonJS({
  "node_modules/@stdlib/array/dtype/lib/main.js"(exports, module) {
    "use strict";
    var isBuffer = require_lib32();
    var isArray = require_lib29();
    var constructorName = require_lib33();
    var ctor2dtype = require_ctor2dtype();
    var CTORS = require_ctors2();
    var DTYPES = require_dtypes2();
    var NTYPES = DTYPES.length;
    function dtype(value) {
      var i;
      if (isArray(value)) {
        return "generic";
      }
      if (isBuffer(value)) {
        return null;
      }
      for (i = 0; i < NTYPES; i++) {
        if (value instanceof CTORS[i]) {
          return DTYPES[i];
        }
      }
      return ctor2dtype[constructorName(value)] || null;
    }
    module.exports = dtype;
  }
});

// node_modules/@stdlib/array/dtype/lib/index.js
var require_lib142 = __commonJS({
  "node_modules/@stdlib/array/dtype/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main127();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/arraylike2object/lib/main.js
var require_main128 = __commonJS({
  "node_modules/@stdlib/array/base/arraylike2object/lib/main.js"(exports, module) {
    "use strict";
    var isAccessorArray = require_lib83();
    var getter = require_lib86();
    var setter = require_lib87();
    var accessorGetter = require_lib84();
    var accessorSetter = require_lib85();
    var dtype = require_lib142();
    function arraylike2object(x) {
      var dt = dtype(x);
      if (isAccessorArray(x)) {
        return {
          "data": x,
          "dtype": dt,
          "accessorProtocol": true,
          "accessors": [
            accessorGetter(dt),
            accessorSetter(dt)
          ]
        };
      }
      return {
        "data": x,
        "dtype": dt,
        "accessorProtocol": false,
        "accessors": [
          getter(dt),
          setter(dt)
        ]
      };
    }
    module.exports = arraylike2object;
  }
});

// node_modules/@stdlib/array/base/arraylike2object/lib/index.js
var require_lib143 = __commonJS({
  "node_modules/@stdlib/array/base/arraylike2object/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main128();
    module.exports = main;
  }
});

// node_modules/@stdlib/object/ctor/lib/main.js
var require_main129 = __commonJS({
  "node_modules/@stdlib/object/ctor/lib/main.js"(exports, module) {
    "use strict";
    var Obj = Object;
    module.exports = Obj;
  }
});

// node_modules/@stdlib/object/ctor/lib/index.js
var require_lib144 = __commonJS({
  "node_modules/@stdlib/object/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main129();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/get-prototype-of/lib/native.js
var require_native2 = __commonJS({
  "node_modules/@stdlib/utils/get-prototype-of/lib/native.js"(exports, module) {
    "use strict";
    var getProto = Object.getPrototypeOf;
    module.exports = getProto;
  }
});

// node_modules/@stdlib/utils/get-prototype-of/lib/proto.js
var require_proto = __commonJS({
  "node_modules/@stdlib/utils/get-prototype-of/lib/proto.js"(exports, module) {
    "use strict";
    function getProto(obj) {
      return obj.__proto__;
    }
    module.exports = getProto;
  }
});

// node_modules/@stdlib/utils/get-prototype-of/lib/polyfill.js
var require_polyfill18 = __commonJS({
  "node_modules/@stdlib/utils/get-prototype-of/lib/polyfill.js"(exports, module) {
    "use strict";
    var nativeClass = require_lib14();
    var getProto = require_proto();
    function getPrototypeOf(obj) {
      var proto = getProto(obj);
      if (proto || proto === null) {
        return proto;
      }
      if (nativeClass(obj.constructor) === "[object Function]") {
        return obj.constructor.prototype;
      }
      if (obj instanceof Object) {
        return Object.prototype;
      }
      return null;
    }
    module.exports = getPrototypeOf;
  }
});

// node_modules/@stdlib/utils/get-prototype-of/lib/detect.js
var require_detect2 = __commonJS({
  "node_modules/@stdlib/utils/get-prototype-of/lib/detect.js"(exports, module) {
    "use strict";
    var isFunction = require_lib35();
    var builtin = require_native2();
    var polyfill = require_polyfill18();
    var getProto;
    if (isFunction(Object.getPrototypeOf)) {
      getProto = builtin;
    } else {
      getProto = polyfill;
    }
    module.exports = getProto;
  }
});

// node_modules/@stdlib/utils/get-prototype-of/lib/main.js
var require_main130 = __commonJS({
  "node_modules/@stdlib/utils/get-prototype-of/lib/main.js"(exports, module) {
    "use strict";
    var Object2 = require_lib144();
    var getProto = require_detect2();
    function getPrototypeOf(value) {
      if (value === null || value === void 0) {
        return null;
      }
      value = Object2(value);
      return getProto(value);
    }
    module.exports = getPrototypeOf;
  }
});

// node_modules/@stdlib/utils/get-prototype-of/lib/index.js
var require_lib145 = __commonJS({
  "node_modules/@stdlib/utils/get-prototype-of/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main130();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-plain-object/lib/main.js
var require_main131 = __commonJS({
  "node_modules/@stdlib/assert/is-plain-object/lib/main.js"(exports, module) {
    "use strict";
    var isObject = require_lib124();
    var isFunction = require_lib35();
    var getPrototypeOf = require_lib145();
    var hasOwnProp = require_lib12();
    var nativeClass = require_lib14();
    var objectPrototype = Object.prototype;
    function ownProps(obj) {
      var key;
      for (key in obj) {
        if (!hasOwnProp(obj, key)) {
          return false;
        }
      }
      return true;
    }
    function isPlainObject(value) {
      var proto;
      if (!isObject(value)) {
        return false;
      }
      proto = getPrototypeOf(value);
      if (!proto) {
        return true;
      }
      return (
        // Cannot have own `constructor` property:
        !hasOwnProp(value, "constructor") && // Prototype `constructor` property must be a function (see also https://bugs.jquery.com/ticket/9897 and http://stackoverflow.com/questions/18531624/isplainobject-thing):
        hasOwnProp(proto, "constructor") && isFunction(proto.constructor) && nativeClass(proto.constructor) === "[object Function]" && // Test for object-specific method:
        hasOwnProp(proto, "isPrototypeOf") && isFunction(proto.isPrototypeOf) && // Test if the prototype matches the global `Object` prototype (same realm):
        (proto === objectPrototype || // Test that all properties are own properties (cross-realm; *most* likely a plain object):
        ownProps(value))
      );
    }
    module.exports = isPlainObject;
  }
});

// node_modules/@stdlib/assert/is-plain-object/lib/index.js
var require_lib146 = __commonJS({
  "node_modules/@stdlib/assert/is-plain-object/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main131();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-array-like/lib/main.js
var require_main132 = __commonJS({
  "node_modules/@stdlib/assert/is-array-like/lib/main.js"(exports, module) {
    "use strict";
    var isInteger = require_lib7();
    var MAX_LENGTH = require_lib8();
    function isArrayLike(value) {
      return value !== void 0 && value !== null && typeof value !== "function" && typeof value.length === "number" && isInteger(value.length) && value.length >= 0 && value.length <= MAX_LENGTH;
    }
    module.exports = isArrayLike;
  }
});

// node_modules/@stdlib/assert/is-array-like/lib/index.js
var require_lib147 = __commonJS({
  "node_modules/@stdlib/assert/is-array-like/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main132();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-node-buffer-support/lib/buffer.js
var require_buffer = __commonJS({
  "node_modules/@stdlib/assert/has-node-buffer-support/lib/buffer.js"(exports, module) {
    "use strict";
    var main = typeof Buffer === "function" ? Buffer : null;
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/has-node-buffer-support/lib/main.js
var require_main133 = __commonJS({
  "node_modules/@stdlib/assert/has-node-buffer-support/lib/main.js"(exports, module) {
    "use strict";
    var isBuffer = require_lib32();
    var GlobalBuffer = require_buffer();
    function hasNodeBufferSupport() {
      var bool;
      var b;
      if (typeof GlobalBuffer !== "function") {
        return false;
      }
      try {
        if (typeof GlobalBuffer.from === "function") {
          b = GlobalBuffer.from([1, 2, 3, 4]);
        } else {
          b = new GlobalBuffer([1, 2, 3, 4]);
        }
        bool = isBuffer(b) && b[0] === 1 && b[1] === 2 && b[2] === 3 && b[3] === 4;
      } catch (err) {
        bool = false;
      }
      return bool;
    }
    module.exports = hasNodeBufferSupport;
  }
});

// node_modules/@stdlib/assert/has-node-buffer-support/lib/index.js
var require_lib148 = __commonJS({
  "node_modules/@stdlib/assert/has-node-buffer-support/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main133();
    module.exports = main;
  }
});

// node_modules/base64-js/index.js
var require_base64_js = __commonJS({
  "node_modules/base64-js/index.js"(exports) {
    "use strict";
    exports.byteLength = byteLength;
    exports.toByteArray = toByteArray;
    exports.fromByteArray = fromByteArray;
    var lookup = [];
    var revLookup = [];
    var Arr = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
    var code = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    for (i = 0, len = code.length; i < len; ++i) {
      lookup[i] = code[i];
      revLookup[code.charCodeAt(i)] = i;
    }
    var i;
    var len;
    revLookup["-".charCodeAt(0)] = 62;
    revLookup["_".charCodeAt(0)] = 63;
    function getLens(b64) {
      var len2 = b64.length;
      if (len2 % 4 > 0) {
        throw new Error("Invalid string. Length must be a multiple of 4");
      }
      var validLen = b64.indexOf("=");
      if (validLen === -1) validLen = len2;
      var placeHoldersLen = validLen === len2 ? 0 : 4 - validLen % 4;
      return [validLen, placeHoldersLen];
    }
    function byteLength(b64) {
      var lens = getLens(b64);
      var validLen = lens[0];
      var placeHoldersLen = lens[1];
      return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
    }
    function _byteLength(b64, validLen, placeHoldersLen) {
      return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
    }
    function toByteArray(b64) {
      var tmp;
      var lens = getLens(b64);
      var validLen = lens[0];
      var placeHoldersLen = lens[1];
      var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen));
      var curByte = 0;
      var len2 = placeHoldersLen > 0 ? validLen - 4 : validLen;
      var i2;
      for (i2 = 0; i2 < len2; i2 += 4) {
        tmp = revLookup[b64.charCodeAt(i2)] << 18 | revLookup[b64.charCodeAt(i2 + 1)] << 12 | revLookup[b64.charCodeAt(i2 + 2)] << 6 | revLookup[b64.charCodeAt(i2 + 3)];
        arr[curByte++] = tmp >> 16 & 255;
        arr[curByte++] = tmp >> 8 & 255;
        arr[curByte++] = tmp & 255;
      }
      if (placeHoldersLen === 2) {
        tmp = revLookup[b64.charCodeAt(i2)] << 2 | revLookup[b64.charCodeAt(i2 + 1)] >> 4;
        arr[curByte++] = tmp & 255;
      }
      if (placeHoldersLen === 1) {
        tmp = revLookup[b64.charCodeAt(i2)] << 10 | revLookup[b64.charCodeAt(i2 + 1)] << 4 | revLookup[b64.charCodeAt(i2 + 2)] >> 2;
        arr[curByte++] = tmp >> 8 & 255;
        arr[curByte++] = tmp & 255;
      }
      return arr;
    }
    function tripletToBase64(num) {
      return lookup[num >> 18 & 63] + lookup[num >> 12 & 63] + lookup[num >> 6 & 63] + lookup[num & 63];
    }
    function encodeChunk(uint8, start, end) {
      var tmp;
      var output = [];
      for (var i2 = start; i2 < end; i2 += 3) {
        tmp = (uint8[i2] << 16 & 16711680) + (uint8[i2 + 1] << 8 & 65280) + (uint8[i2 + 2] & 255);
        output.push(tripletToBase64(tmp));
      }
      return output.join("");
    }
    function fromByteArray(uint8) {
      var tmp;
      var len2 = uint8.length;
      var extraBytes = len2 % 3;
      var parts = [];
      var maxChunkLength = 16383;
      for (var i2 = 0, len22 = len2 - extraBytes; i2 < len22; i2 += maxChunkLength) {
        parts.push(encodeChunk(uint8, i2, i2 + maxChunkLength > len22 ? len22 : i2 + maxChunkLength));
      }
      if (extraBytes === 1) {
        tmp = uint8[len2 - 1];
        parts.push(
          lookup[tmp >> 2] + lookup[tmp << 4 & 63] + "=="
        );
      } else if (extraBytes === 2) {
        tmp = (uint8[len2 - 2] << 8) + uint8[len2 - 1];
        parts.push(
          lookup[tmp >> 10] + lookup[tmp >> 4 & 63] + lookup[tmp << 2 & 63] + "="
        );
      }
      return parts.join("");
    }
  }
});

// node_modules/ieee754/index.js
var require_ieee754 = __commonJS({
  "node_modules/ieee754/index.js"(exports) {
    "use strict";
    exports.read = function(buffer, offset, isLE, mLen, nBytes) {
      var e, m;
      var eLen = nBytes * 8 - mLen - 1;
      var eMax = (1 << eLen) - 1;
      var eBias = eMax >> 1;
      var nBits = -7;
      var i = isLE ? nBytes - 1 : 0;
      var d = isLE ? -1 : 1;
      var s = buffer[offset + i];
      i += d;
      e = s & (1 << -nBits) - 1;
      s >>= -nBits;
      nBits += eLen;
      for (; nBits > 0; e = e * 256 + buffer[offset + i], i += d, nBits -= 8) {
      }
      m = e & (1 << -nBits) - 1;
      e >>= -nBits;
      nBits += mLen;
      for (; nBits > 0; m = m * 256 + buffer[offset + i], i += d, nBits -= 8) {
      }
      if (e === 0) {
        e = 1 - eBias;
      } else if (e === eMax) {
        return m ? NaN : (s ? -1 : 1) * Infinity;
      } else {
        m = m + Math.pow(2, mLen);
        e = e - eBias;
      }
      return (s ? -1 : 1) * m * Math.pow(2, e - mLen);
    };
    exports.write = function(buffer, value, offset, isLE, mLen, nBytes) {
      var e, m, c;
      var eLen = nBytes * 8 - mLen - 1;
      var eMax = (1 << eLen) - 1;
      var eBias = eMax >> 1;
      var rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
      var i = isLE ? 0 : nBytes - 1;
      var d = isLE ? 1 : -1;
      var s = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
      value = Math.abs(value);
      if (isNaN(value) || value === Infinity) {
        m = isNaN(value) ? 1 : 0;
        e = eMax;
      } else {
        e = Math.floor(Math.log(value) / Math.LN2);
        if (value * (c = Math.pow(2, -e)) < 1) {
          e--;
          c *= 2;
        }
        if (e + eBias >= 1) {
          value += rt / c;
        } else {
          value += rt * Math.pow(2, 1 - eBias);
        }
        if (value * c >= 2) {
          e++;
          c /= 2;
        }
        if (e + eBias >= eMax) {
          m = 0;
          e = eMax;
        } else if (e + eBias >= 1) {
          m = (value * c - 1) * Math.pow(2, mLen);
          e = e + eBias;
        } else {
          m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
          e = 0;
        }
      }
      for (; mLen >= 8; buffer[offset + i] = m & 255, i += d, m /= 256, mLen -= 8) {
      }
      e = e << mLen | m;
      eLen += mLen;
      for (; eLen > 0; buffer[offset + i] = e & 255, i += d, e /= 256, eLen -= 8) {
      }
      buffer[offset + i - d] |= s * 128;
    };
  }
});

// node_modules/buffer/index.js
var require_buffer2 = __commonJS({
  "node_modules/buffer/index.js"(exports) {
    "use strict";
    var base64 = require_base64_js();
    var ieee754 = require_ieee754();
    var customInspectSymbol = typeof Symbol === "function" && typeof Symbol["for"] === "function" ? Symbol["for"]("nodejs.util.inspect.custom") : null;
    exports.Buffer = Buffer2;
    exports.SlowBuffer = SlowBuffer;
    exports.INSPECT_MAX_BYTES = 50;
    var K_MAX_LENGTH = 2147483647;
    exports.kMaxLength = K_MAX_LENGTH;
    Buffer2.TYPED_ARRAY_SUPPORT = typedArraySupport();
    if (!Buffer2.TYPED_ARRAY_SUPPORT && typeof console !== "undefined" && typeof console.error === "function") {
      console.error(
        "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
      );
    }
    function typedArraySupport() {
      try {
        const arr = new Uint8Array(1);
        const proto = { foo: function() {
          return 42;
        } };
        Object.setPrototypeOf(proto, Uint8Array.prototype);
        Object.setPrototypeOf(arr, proto);
        return arr.foo() === 42;
      } catch (e) {
        return false;
      }
    }
    Object.defineProperty(Buffer2.prototype, "parent", {
      enumerable: true,
      get: function() {
        if (!Buffer2.isBuffer(this)) return void 0;
        return this.buffer;
      }
    });
    Object.defineProperty(Buffer2.prototype, "offset", {
      enumerable: true,
      get: function() {
        if (!Buffer2.isBuffer(this)) return void 0;
        return this.byteOffset;
      }
    });
    function createBuffer(length) {
      if (length > K_MAX_LENGTH) {
        throw new RangeError('The value "' + length + '" is invalid for option "size"');
      }
      const buf = new Uint8Array(length);
      Object.setPrototypeOf(buf, Buffer2.prototype);
      return buf;
    }
    function Buffer2(arg, encodingOrOffset, length) {
      if (typeof arg === "number") {
        if (typeof encodingOrOffset === "string") {
          throw new TypeError(
            'The "string" argument must be of type string. Received type number'
          );
        }
        return allocUnsafe(arg);
      }
      return from(arg, encodingOrOffset, length);
    }
    Buffer2.poolSize = 8192;
    function from(value, encodingOrOffset, length) {
      if (typeof value === "string") {
        return fromString(value, encodingOrOffset);
      }
      if (ArrayBuffer.isView(value)) {
        return fromArrayView(value);
      }
      if (value == null) {
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
        );
      }
      if (isInstance(value, ArrayBuffer) || value && isInstance(value.buffer, ArrayBuffer)) {
        return fromArrayBuffer(value, encodingOrOffset, length);
      }
      if (typeof SharedArrayBuffer !== "undefined" && (isInstance(value, SharedArrayBuffer) || value && isInstance(value.buffer, SharedArrayBuffer))) {
        return fromArrayBuffer(value, encodingOrOffset, length);
      }
      if (typeof value === "number") {
        throw new TypeError(
          'The "value" argument must not be of type number. Received type number'
        );
      }
      const valueOf = value.valueOf && value.valueOf();
      if (valueOf != null && valueOf !== value) {
        return Buffer2.from(valueOf, encodingOrOffset, length);
      }
      const b = fromObject(value);
      if (b) return b;
      if (typeof Symbol !== "undefined" && Symbol.toPrimitive != null && typeof value[Symbol.toPrimitive] === "function") {
        return Buffer2.from(value[Symbol.toPrimitive]("string"), encodingOrOffset, length);
      }
      throw new TypeError(
        "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
      );
    }
    Buffer2.from = function(value, encodingOrOffset, length) {
      return from(value, encodingOrOffset, length);
    };
    Object.setPrototypeOf(Buffer2.prototype, Uint8Array.prototype);
    Object.setPrototypeOf(Buffer2, Uint8Array);
    function assertSize(size) {
      if (typeof size !== "number") {
        throw new TypeError('"size" argument must be of type number');
      } else if (size < 0) {
        throw new RangeError('The value "' + size + '" is invalid for option "size"');
      }
    }
    function alloc(size, fill, encoding) {
      assertSize(size);
      if (size <= 0) {
        return createBuffer(size);
      }
      if (fill !== void 0) {
        return typeof encoding === "string" ? createBuffer(size).fill(fill, encoding) : createBuffer(size).fill(fill);
      }
      return createBuffer(size);
    }
    Buffer2.alloc = function(size, fill, encoding) {
      return alloc(size, fill, encoding);
    };
    function allocUnsafe(size) {
      assertSize(size);
      return createBuffer(size < 0 ? 0 : checked(size) | 0);
    }
    Buffer2.allocUnsafe = function(size) {
      return allocUnsafe(size);
    };
    Buffer2.allocUnsafeSlow = function(size) {
      return allocUnsafe(size);
    };
    function fromString(string, encoding) {
      if (typeof encoding !== "string" || encoding === "") {
        encoding = "utf8";
      }
      if (!Buffer2.isEncoding(encoding)) {
        throw new TypeError("Unknown encoding: " + encoding);
      }
      const length = byteLength(string, encoding) | 0;
      let buf = createBuffer(length);
      const actual = buf.write(string, encoding);
      if (actual !== length) {
        buf = buf.slice(0, actual);
      }
      return buf;
    }
    function fromArrayLike(array) {
      const length = array.length < 0 ? 0 : checked(array.length) | 0;
      const buf = createBuffer(length);
      for (let i = 0; i < length; i += 1) {
        buf[i] = array[i] & 255;
      }
      return buf;
    }
    function fromArrayView(arrayView) {
      if (isInstance(arrayView, Uint8Array)) {
        const copy = new Uint8Array(arrayView);
        return fromArrayBuffer(copy.buffer, copy.byteOffset, copy.byteLength);
      }
      return fromArrayLike(arrayView);
    }
    function fromArrayBuffer(array, byteOffset, length) {
      if (byteOffset < 0 || array.byteLength < byteOffset) {
        throw new RangeError('"offset" is outside of buffer bounds');
      }
      if (array.byteLength < byteOffset + (length || 0)) {
        throw new RangeError('"length" is outside of buffer bounds');
      }
      let buf;
      if (byteOffset === void 0 && length === void 0) {
        buf = new Uint8Array(array);
      } else if (length === void 0) {
        buf = new Uint8Array(array, byteOffset);
      } else {
        buf = new Uint8Array(array, byteOffset, length);
      }
      Object.setPrototypeOf(buf, Buffer2.prototype);
      return buf;
    }
    function fromObject(obj) {
      if (Buffer2.isBuffer(obj)) {
        const len = checked(obj.length) | 0;
        const buf = createBuffer(len);
        if (buf.length === 0) {
          return buf;
        }
        obj.copy(buf, 0, 0, len);
        return buf;
      }
      if (obj.length !== void 0) {
        if (typeof obj.length !== "number" || numberIsNaN(obj.length)) {
          return createBuffer(0);
        }
        return fromArrayLike(obj);
      }
      if (obj.type === "Buffer" && Array.isArray(obj.data)) {
        return fromArrayLike(obj.data);
      }
    }
    function checked(length) {
      if (length >= K_MAX_LENGTH) {
        throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + K_MAX_LENGTH.toString(16) + " bytes");
      }
      return length | 0;
    }
    function SlowBuffer(length) {
      if (+length != length) {
        length = 0;
      }
      return Buffer2.alloc(+length);
    }
    Buffer2.isBuffer = function isBuffer(b) {
      return b != null && b._isBuffer === true && b !== Buffer2.prototype;
    };
    Buffer2.compare = function compare(a, b) {
      if (isInstance(a, Uint8Array)) a = Buffer2.from(a, a.offset, a.byteLength);
      if (isInstance(b, Uint8Array)) b = Buffer2.from(b, b.offset, b.byteLength);
      if (!Buffer2.isBuffer(a) || !Buffer2.isBuffer(b)) {
        throw new TypeError(
          'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
        );
      }
      if (a === b) return 0;
      let x = a.length;
      let y = b.length;
      for (let i = 0, len = Math.min(x, y); i < len; ++i) {
        if (a[i] !== b[i]) {
          x = a[i];
          y = b[i];
          break;
        }
      }
      if (x < y) return -1;
      if (y < x) return 1;
      return 0;
    };
    Buffer2.isEncoding = function isEncoding(encoding) {
      switch (String(encoding).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return true;
        default:
          return false;
      }
    };
    Buffer2.concat = function concat(list, length) {
      if (!Array.isArray(list)) {
        throw new TypeError('"list" argument must be an Array of Buffers');
      }
      if (list.length === 0) {
        return Buffer2.alloc(0);
      }
      let i;
      if (length === void 0) {
        length = 0;
        for (i = 0; i < list.length; ++i) {
          length += list[i].length;
        }
      }
      const buffer = Buffer2.allocUnsafe(length);
      let pos = 0;
      for (i = 0; i < list.length; ++i) {
        let buf = list[i];
        if (isInstance(buf, Uint8Array)) {
          if (pos + buf.length > buffer.length) {
            if (!Buffer2.isBuffer(buf)) buf = Buffer2.from(buf);
            buf.copy(buffer, pos);
          } else {
            Uint8Array.prototype.set.call(
              buffer,
              buf,
              pos
            );
          }
        } else if (!Buffer2.isBuffer(buf)) {
          throw new TypeError('"list" argument must be an Array of Buffers');
        } else {
          buf.copy(buffer, pos);
        }
        pos += buf.length;
      }
      return buffer;
    };
    function byteLength(string, encoding) {
      if (Buffer2.isBuffer(string)) {
        return string.length;
      }
      if (ArrayBuffer.isView(string) || isInstance(string, ArrayBuffer)) {
        return string.byteLength;
      }
      if (typeof string !== "string") {
        throw new TypeError(
          'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof string
        );
      }
      const len = string.length;
      const mustMatch = arguments.length > 2 && arguments[2] === true;
      if (!mustMatch && len === 0) return 0;
      let loweredCase = false;
      for (; ; ) {
        switch (encoding) {
          case "ascii":
          case "latin1":
          case "binary":
            return len;
          case "utf8":
          case "utf-8":
            return utf8ToBytes(string).length;
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return len * 2;
          case "hex":
            return len >>> 1;
          case "base64":
            return base64ToBytes(string).length;
          default:
            if (loweredCase) {
              return mustMatch ? -1 : utf8ToBytes(string).length;
            }
            encoding = ("" + encoding).toLowerCase();
            loweredCase = true;
        }
      }
    }
    Buffer2.byteLength = byteLength;
    function slowToString(encoding, start, end) {
      let loweredCase = false;
      if (start === void 0 || start < 0) {
        start = 0;
      }
      if (start > this.length) {
        return "";
      }
      if (end === void 0 || end > this.length) {
        end = this.length;
      }
      if (end <= 0) {
        return "";
      }
      end >>>= 0;
      start >>>= 0;
      if (end <= start) {
        return "";
      }
      if (!encoding) encoding = "utf8";
      while (true) {
        switch (encoding) {
          case "hex":
            return hexSlice(this, start, end);
          case "utf8":
          case "utf-8":
            return utf8Slice(this, start, end);
          case "ascii":
            return asciiSlice(this, start, end);
          case "latin1":
          case "binary":
            return latin1Slice(this, start, end);
          case "base64":
            return base64Slice(this, start, end);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return utf16leSlice(this, start, end);
          default:
            if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
            encoding = (encoding + "").toLowerCase();
            loweredCase = true;
        }
      }
    }
    Buffer2.prototype._isBuffer = true;
    function swap(b, n, m) {
      const i = b[n];
      b[n] = b[m];
      b[m] = i;
    }
    Buffer2.prototype.swap16 = function swap16() {
      const len = this.length;
      if (len % 2 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 16-bits");
      }
      for (let i = 0; i < len; i += 2) {
        swap(this, i, i + 1);
      }
      return this;
    };
    Buffer2.prototype.swap32 = function swap32() {
      const len = this.length;
      if (len % 4 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 32-bits");
      }
      for (let i = 0; i < len; i += 4) {
        swap(this, i, i + 3);
        swap(this, i + 1, i + 2);
      }
      return this;
    };
    Buffer2.prototype.swap64 = function swap64() {
      const len = this.length;
      if (len % 8 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 64-bits");
      }
      for (let i = 0; i < len; i += 8) {
        swap(this, i, i + 7);
        swap(this, i + 1, i + 6);
        swap(this, i + 2, i + 5);
        swap(this, i + 3, i + 4);
      }
      return this;
    };
    Buffer2.prototype.toString = function toString() {
      const length = this.length;
      if (length === 0) return "";
      if (arguments.length === 0) return utf8Slice(this, 0, length);
      return slowToString.apply(this, arguments);
    };
    Buffer2.prototype.toLocaleString = Buffer2.prototype.toString;
    Buffer2.prototype.equals = function equals(b) {
      if (!Buffer2.isBuffer(b)) throw new TypeError("Argument must be a Buffer");
      if (this === b) return true;
      return Buffer2.compare(this, b) === 0;
    };
    Buffer2.prototype.inspect = function inspect() {
      let str = "";
      const max = exports.INSPECT_MAX_BYTES;
      str = this.toString("hex", 0, max).replace(/(.{2})/g, "$1 ").trim();
      if (this.length > max) str += " ... ";
      return "<Buffer " + str + ">";
    };
    if (customInspectSymbol) {
      Buffer2.prototype[customInspectSymbol] = Buffer2.prototype.inspect;
    }
    Buffer2.prototype.compare = function compare(target, start, end, thisStart, thisEnd) {
      if (isInstance(target, Uint8Array)) {
        target = Buffer2.from(target, target.offset, target.byteLength);
      }
      if (!Buffer2.isBuffer(target)) {
        throw new TypeError(
          'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof target
        );
      }
      if (start === void 0) {
        start = 0;
      }
      if (end === void 0) {
        end = target ? target.length : 0;
      }
      if (thisStart === void 0) {
        thisStart = 0;
      }
      if (thisEnd === void 0) {
        thisEnd = this.length;
      }
      if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) {
        throw new RangeError("out of range index");
      }
      if (thisStart >= thisEnd && start >= end) {
        return 0;
      }
      if (thisStart >= thisEnd) {
        return -1;
      }
      if (start >= end) {
        return 1;
      }
      start >>>= 0;
      end >>>= 0;
      thisStart >>>= 0;
      thisEnd >>>= 0;
      if (this === target) return 0;
      let x = thisEnd - thisStart;
      let y = end - start;
      const len = Math.min(x, y);
      const thisCopy = this.slice(thisStart, thisEnd);
      const targetCopy = target.slice(start, end);
      for (let i = 0; i < len; ++i) {
        if (thisCopy[i] !== targetCopy[i]) {
          x = thisCopy[i];
          y = targetCopy[i];
          break;
        }
      }
      if (x < y) return -1;
      if (y < x) return 1;
      return 0;
    };
    function bidirectionalIndexOf(buffer, val, byteOffset, encoding, dir) {
      if (buffer.length === 0) return -1;
      if (typeof byteOffset === "string") {
        encoding = byteOffset;
        byteOffset = 0;
      } else if (byteOffset > 2147483647) {
        byteOffset = 2147483647;
      } else if (byteOffset < -2147483648) {
        byteOffset = -2147483648;
      }
      byteOffset = +byteOffset;
      if (numberIsNaN(byteOffset)) {
        byteOffset = dir ? 0 : buffer.length - 1;
      }
      if (byteOffset < 0) byteOffset = buffer.length + byteOffset;
      if (byteOffset >= buffer.length) {
        if (dir) return -1;
        else byteOffset = buffer.length - 1;
      } else if (byteOffset < 0) {
        if (dir) byteOffset = 0;
        else return -1;
      }
      if (typeof val === "string") {
        val = Buffer2.from(val, encoding);
      }
      if (Buffer2.isBuffer(val)) {
        if (val.length === 0) {
          return -1;
        }
        return arrayIndexOf(buffer, val, byteOffset, encoding, dir);
      } else if (typeof val === "number") {
        val = val & 255;
        if (typeof Uint8Array.prototype.indexOf === "function") {
          if (dir) {
            return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset);
          } else {
            return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset);
          }
        }
        return arrayIndexOf(buffer, [val], byteOffset, encoding, dir);
      }
      throw new TypeError("val must be string, number or Buffer");
    }
    function arrayIndexOf(arr, val, byteOffset, encoding, dir) {
      let indexSize = 1;
      let arrLength = arr.length;
      let valLength = val.length;
      if (encoding !== void 0) {
        encoding = String(encoding).toLowerCase();
        if (encoding === "ucs2" || encoding === "ucs-2" || encoding === "utf16le" || encoding === "utf-16le") {
          if (arr.length < 2 || val.length < 2) {
            return -1;
          }
          indexSize = 2;
          arrLength /= 2;
          valLength /= 2;
          byteOffset /= 2;
        }
      }
      function read(buf, i2) {
        if (indexSize === 1) {
          return buf[i2];
        } else {
          return buf.readUInt16BE(i2 * indexSize);
        }
      }
      let i;
      if (dir) {
        let foundIndex = -1;
        for (i = byteOffset; i < arrLength; i++) {
          if (read(arr, i) === read(val, foundIndex === -1 ? 0 : i - foundIndex)) {
            if (foundIndex === -1) foundIndex = i;
            if (i - foundIndex + 1 === valLength) return foundIndex * indexSize;
          } else {
            if (foundIndex !== -1) i -= i - foundIndex;
            foundIndex = -1;
          }
        }
      } else {
        if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
        for (i = byteOffset; i >= 0; i--) {
          let found = true;
          for (let j = 0; j < valLength; j++) {
            if (read(arr, i + j) !== read(val, j)) {
              found = false;
              break;
            }
          }
          if (found) return i;
        }
      }
      return -1;
    }
    Buffer2.prototype.includes = function includes(val, byteOffset, encoding) {
      return this.indexOf(val, byteOffset, encoding) !== -1;
    };
    Buffer2.prototype.indexOf = function indexOf(val, byteOffset, encoding) {
      return bidirectionalIndexOf(this, val, byteOffset, encoding, true);
    };
    Buffer2.prototype.lastIndexOf = function lastIndexOf(val, byteOffset, encoding) {
      return bidirectionalIndexOf(this, val, byteOffset, encoding, false);
    };
    function hexWrite(buf, string, offset, length) {
      offset = Number(offset) || 0;
      const remaining = buf.length - offset;
      if (!length) {
        length = remaining;
      } else {
        length = Number(length);
        if (length > remaining) {
          length = remaining;
        }
      }
      const strLen = string.length;
      if (length > strLen / 2) {
        length = strLen / 2;
      }
      let i;
      for (i = 0; i < length; ++i) {
        const parsed = parseInt(string.substr(i * 2, 2), 16);
        if (numberIsNaN(parsed)) return i;
        buf[offset + i] = parsed;
      }
      return i;
    }
    function utf8Write(buf, string, offset, length) {
      return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length);
    }
    function asciiWrite(buf, string, offset, length) {
      return blitBuffer(asciiToBytes(string), buf, offset, length);
    }
    function base64Write(buf, string, offset, length) {
      return blitBuffer(base64ToBytes(string), buf, offset, length);
    }
    function ucs2Write(buf, string, offset, length) {
      return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length);
    }
    Buffer2.prototype.write = function write(string, offset, length, encoding) {
      if (offset === void 0) {
        encoding = "utf8";
        length = this.length;
        offset = 0;
      } else if (length === void 0 && typeof offset === "string") {
        encoding = offset;
        length = this.length;
        offset = 0;
      } else if (isFinite(offset)) {
        offset = offset >>> 0;
        if (isFinite(length)) {
          length = length >>> 0;
          if (encoding === void 0) encoding = "utf8";
        } else {
          encoding = length;
          length = void 0;
        }
      } else {
        throw new Error(
          "Buffer.write(string, encoding, offset[, length]) is no longer supported"
        );
      }
      const remaining = this.length - offset;
      if (length === void 0 || length > remaining) length = remaining;
      if (string.length > 0 && (length < 0 || offset < 0) || offset > this.length) {
        throw new RangeError("Attempt to write outside buffer bounds");
      }
      if (!encoding) encoding = "utf8";
      let loweredCase = false;
      for (; ; ) {
        switch (encoding) {
          case "hex":
            return hexWrite(this, string, offset, length);
          case "utf8":
          case "utf-8":
            return utf8Write(this, string, offset, length);
          case "ascii":
          case "latin1":
          case "binary":
            return asciiWrite(this, string, offset, length);
          case "base64":
            return base64Write(this, string, offset, length);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return ucs2Write(this, string, offset, length);
          default:
            if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
            encoding = ("" + encoding).toLowerCase();
            loweredCase = true;
        }
      }
    };
    Buffer2.prototype.toJSON = function toJSON() {
      return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
      };
    };
    function base64Slice(buf, start, end) {
      if (start === 0 && end === buf.length) {
        return base64.fromByteArray(buf);
      } else {
        return base64.fromByteArray(buf.slice(start, end));
      }
    }
    function utf8Slice(buf, start, end) {
      end = Math.min(buf.length, end);
      const res = [];
      let i = start;
      while (i < end) {
        const firstByte = buf[i];
        let codePoint = null;
        let bytesPerSequence = firstByte > 239 ? 4 : firstByte > 223 ? 3 : firstByte > 191 ? 2 : 1;
        if (i + bytesPerSequence <= end) {
          let secondByte, thirdByte, fourthByte, tempCodePoint;
          switch (bytesPerSequence) {
            case 1:
              if (firstByte < 128) {
                codePoint = firstByte;
              }
              break;
            case 2:
              secondByte = buf[i + 1];
              if ((secondByte & 192) === 128) {
                tempCodePoint = (firstByte & 31) << 6 | secondByte & 63;
                if (tempCodePoint > 127) {
                  codePoint = tempCodePoint;
                }
              }
              break;
            case 3:
              secondByte = buf[i + 1];
              thirdByte = buf[i + 2];
              if ((secondByte & 192) === 128 && (thirdByte & 192) === 128) {
                tempCodePoint = (firstByte & 15) << 12 | (secondByte & 63) << 6 | thirdByte & 63;
                if (tempCodePoint > 2047 && (tempCodePoint < 55296 || tempCodePoint > 57343)) {
                  codePoint = tempCodePoint;
                }
              }
              break;
            case 4:
              secondByte = buf[i + 1];
              thirdByte = buf[i + 2];
              fourthByte = buf[i + 3];
              if ((secondByte & 192) === 128 && (thirdByte & 192) === 128 && (fourthByte & 192) === 128) {
                tempCodePoint = (firstByte & 15) << 18 | (secondByte & 63) << 12 | (thirdByte & 63) << 6 | fourthByte & 63;
                if (tempCodePoint > 65535 && tempCodePoint < 1114112) {
                  codePoint = tempCodePoint;
                }
              }
          }
        }
        if (codePoint === null) {
          codePoint = 65533;
          bytesPerSequence = 1;
        } else if (codePoint > 65535) {
          codePoint -= 65536;
          res.push(codePoint >>> 10 & 1023 | 55296);
          codePoint = 56320 | codePoint & 1023;
        }
        res.push(codePoint);
        i += bytesPerSequence;
      }
      return decodeCodePointsArray(res);
    }
    var MAX_ARGUMENTS_LENGTH = 4096;
    function decodeCodePointsArray(codePoints) {
      const len = codePoints.length;
      if (len <= MAX_ARGUMENTS_LENGTH) {
        return String.fromCharCode.apply(String, codePoints);
      }
      let res = "";
      let i = 0;
      while (i < len) {
        res += String.fromCharCode.apply(
          String,
          codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
        );
      }
      return res;
    }
    function asciiSlice(buf, start, end) {
      let ret = "";
      end = Math.min(buf.length, end);
      for (let i = start; i < end; ++i) {
        ret += String.fromCharCode(buf[i] & 127);
      }
      return ret;
    }
    function latin1Slice(buf, start, end) {
      let ret = "";
      end = Math.min(buf.length, end);
      for (let i = start; i < end; ++i) {
        ret += String.fromCharCode(buf[i]);
      }
      return ret;
    }
    function hexSlice(buf, start, end) {
      const len = buf.length;
      if (!start || start < 0) start = 0;
      if (!end || end < 0 || end > len) end = len;
      let out = "";
      for (let i = start; i < end; ++i) {
        out += hexSliceLookupTable[buf[i]];
      }
      return out;
    }
    function utf16leSlice(buf, start, end) {
      const bytes = buf.slice(start, end);
      let res = "";
      for (let i = 0; i < bytes.length - 1; i += 2) {
        res += String.fromCharCode(bytes[i] + bytes[i + 1] * 256);
      }
      return res;
    }
    Buffer2.prototype.slice = function slice(start, end) {
      const len = this.length;
      start = ~~start;
      end = end === void 0 ? len : ~~end;
      if (start < 0) {
        start += len;
        if (start < 0) start = 0;
      } else if (start > len) {
        start = len;
      }
      if (end < 0) {
        end += len;
        if (end < 0) end = 0;
      } else if (end > len) {
        end = len;
      }
      if (end < start) end = start;
      const newBuf = this.subarray(start, end);
      Object.setPrototypeOf(newBuf, Buffer2.prototype);
      return newBuf;
    };
    function checkOffset(offset, ext, length) {
      if (offset % 1 !== 0 || offset < 0) throw new RangeError("offset is not uint");
      if (offset + ext > length) throw new RangeError("Trying to access beyond buffer length");
    }
    Buffer2.prototype.readUintLE = Buffer2.prototype.readUIntLE = function readUIntLE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let val = this[offset];
      let mul = 1;
      let i = 0;
      while (++i < byteLength2 && (mul *= 256)) {
        val += this[offset + i] * mul;
      }
      return val;
    };
    Buffer2.prototype.readUintBE = Buffer2.prototype.readUIntBE = function readUIntBE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        checkOffset(offset, byteLength2, this.length);
      }
      let val = this[offset + --byteLength2];
      let mul = 1;
      while (byteLength2 > 0 && (mul *= 256)) {
        val += this[offset + --byteLength2] * mul;
      }
      return val;
    };
    Buffer2.prototype.readUint8 = Buffer2.prototype.readUInt8 = function readUInt8(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 1, this.length);
      return this[offset];
    };
    Buffer2.prototype.readUint16LE = Buffer2.prototype.readUInt16LE = function readUInt16LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      return this[offset] | this[offset + 1] << 8;
    };
    Buffer2.prototype.readUint16BE = Buffer2.prototype.readUInt16BE = function readUInt16BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      return this[offset] << 8 | this[offset + 1];
    };
    Buffer2.prototype.readUint32LE = Buffer2.prototype.readUInt32LE = function readUInt32LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 16777216;
    };
    Buffer2.prototype.readUint32BE = Buffer2.prototype.readUInt32BE = function readUInt32BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] * 16777216 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
    };
    Buffer2.prototype.readBigUInt64LE = defineBigIntMethod(function readBigUInt64LE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const lo = first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24;
      const hi = this[++offset] + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + last * 2 ** 24;
      return BigInt(lo) + (BigInt(hi) << BigInt(32));
    });
    Buffer2.prototype.readBigUInt64BE = defineBigIntMethod(function readBigUInt64BE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const hi = first * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
      const lo = this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last;
      return (BigInt(hi) << BigInt(32)) + BigInt(lo);
    });
    Buffer2.prototype.readIntLE = function readIntLE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let val = this[offset];
      let mul = 1;
      let i = 0;
      while (++i < byteLength2 && (mul *= 256)) {
        val += this[offset + i] * mul;
      }
      mul *= 128;
      if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
      return val;
    };
    Buffer2.prototype.readIntBE = function readIntBE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let i = byteLength2;
      let mul = 1;
      let val = this[offset + --i];
      while (i > 0 && (mul *= 256)) {
        val += this[offset + --i] * mul;
      }
      mul *= 128;
      if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
      return val;
    };
    Buffer2.prototype.readInt8 = function readInt8(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 1, this.length);
      if (!(this[offset] & 128)) return this[offset];
      return (255 - this[offset] + 1) * -1;
    };
    Buffer2.prototype.readInt16LE = function readInt16LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      const val = this[offset] | this[offset + 1] << 8;
      return val & 32768 ? val | 4294901760 : val;
    };
    Buffer2.prototype.readInt16BE = function readInt16BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      const val = this[offset + 1] | this[offset] << 8;
      return val & 32768 ? val | 4294901760 : val;
    };
    Buffer2.prototype.readInt32LE = function readInt32LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
    };
    Buffer2.prototype.readInt32BE = function readInt32BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
    };
    Buffer2.prototype.readBigInt64LE = defineBigIntMethod(function readBigInt64LE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const val = this[offset + 4] + this[offset + 5] * 2 ** 8 + this[offset + 6] * 2 ** 16 + (last << 24);
      return (BigInt(val) << BigInt(32)) + BigInt(first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24);
    });
    Buffer2.prototype.readBigInt64BE = defineBigIntMethod(function readBigInt64BE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const val = (first << 24) + // Overflow
      this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
      return (BigInt(val) << BigInt(32)) + BigInt(this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last);
    });
    Buffer2.prototype.readFloatLE = function readFloatLE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return ieee754.read(this, offset, true, 23, 4);
    };
    Buffer2.prototype.readFloatBE = function readFloatBE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return ieee754.read(this, offset, false, 23, 4);
    };
    Buffer2.prototype.readDoubleLE = function readDoubleLE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 8, this.length);
      return ieee754.read(this, offset, true, 52, 8);
    };
    Buffer2.prototype.readDoubleBE = function readDoubleBE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 8, this.length);
      return ieee754.read(this, offset, false, 52, 8);
    };
    function checkInt(buf, value, offset, ext, max, min) {
      if (!Buffer2.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance');
      if (value > max || value < min) throw new RangeError('"value" argument is out of bounds');
      if (offset + ext > buf.length) throw new RangeError("Index out of range");
    }
    Buffer2.prototype.writeUintLE = Buffer2.prototype.writeUIntLE = function writeUIntLE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
        checkInt(this, value, offset, byteLength2, maxBytes, 0);
      }
      let mul = 1;
      let i = 0;
      this[offset] = value & 255;
      while (++i < byteLength2 && (mul *= 256)) {
        this[offset + i] = value / mul & 255;
      }
      return offset + byteLength2;
    };
    Buffer2.prototype.writeUintBE = Buffer2.prototype.writeUIntBE = function writeUIntBE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
        checkInt(this, value, offset, byteLength2, maxBytes, 0);
      }
      let i = byteLength2 - 1;
      let mul = 1;
      this[offset + i] = value & 255;
      while (--i >= 0 && (mul *= 256)) {
        this[offset + i] = value / mul & 255;
      }
      return offset + byteLength2;
    };
    Buffer2.prototype.writeUint8 = Buffer2.prototype.writeUInt8 = function writeUInt8(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 1, 255, 0);
      this[offset] = value & 255;
      return offset + 1;
    };
    Buffer2.prototype.writeUint16LE = Buffer2.prototype.writeUInt16LE = function writeUInt16LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      return offset + 2;
    };
    Buffer2.prototype.writeUint16BE = Buffer2.prototype.writeUInt16BE = function writeUInt16BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
      this[offset] = value >>> 8;
      this[offset + 1] = value & 255;
      return offset + 2;
    };
    Buffer2.prototype.writeUint32LE = Buffer2.prototype.writeUInt32LE = function writeUInt32LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
      this[offset + 3] = value >>> 24;
      this[offset + 2] = value >>> 16;
      this[offset + 1] = value >>> 8;
      this[offset] = value & 255;
      return offset + 4;
    };
    Buffer2.prototype.writeUint32BE = Buffer2.prototype.writeUInt32BE = function writeUInt32BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
      this[offset] = value >>> 24;
      this[offset + 1] = value >>> 16;
      this[offset + 2] = value >>> 8;
      this[offset + 3] = value & 255;
      return offset + 4;
    };
    function wrtBigUInt64LE(buf, value, offset, min, max) {
      checkIntBI(value, min, max, buf, offset, 7);
      let lo = Number(value & BigInt(4294967295));
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      let hi = Number(value >> BigInt(32) & BigInt(4294967295));
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      return offset;
    }
    function wrtBigUInt64BE(buf, value, offset, min, max) {
      checkIntBI(value, min, max, buf, offset, 7);
      let lo = Number(value & BigInt(4294967295));
      buf[offset + 7] = lo;
      lo = lo >> 8;
      buf[offset + 6] = lo;
      lo = lo >> 8;
      buf[offset + 5] = lo;
      lo = lo >> 8;
      buf[offset + 4] = lo;
      let hi = Number(value >> BigInt(32) & BigInt(4294967295));
      buf[offset + 3] = hi;
      hi = hi >> 8;
      buf[offset + 2] = hi;
      hi = hi >> 8;
      buf[offset + 1] = hi;
      hi = hi >> 8;
      buf[offset] = hi;
      return offset + 8;
    }
    Buffer2.prototype.writeBigUInt64LE = defineBigIntMethod(function writeBigUInt64LE(value, offset = 0) {
      return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
    });
    Buffer2.prototype.writeBigUInt64BE = defineBigIntMethod(function writeBigUInt64BE(value, offset = 0) {
      return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
    });
    Buffer2.prototype.writeIntLE = function writeIntLE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        const limit = Math.pow(2, 8 * byteLength2 - 1);
        checkInt(this, value, offset, byteLength2, limit - 1, -limit);
      }
      let i = 0;
      let mul = 1;
      let sub = 0;
      this[offset] = value & 255;
      while (++i < byteLength2 && (mul *= 256)) {
        if (value < 0 && sub === 0 && this[offset + i - 1] !== 0) {
          sub = 1;
        }
        this[offset + i] = (value / mul >> 0) - sub & 255;
      }
      return offset + byteLength2;
    };
    Buffer2.prototype.writeIntBE = function writeIntBE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        const limit = Math.pow(2, 8 * byteLength2 - 1);
        checkInt(this, value, offset, byteLength2, limit - 1, -limit);
      }
      let i = byteLength2 - 1;
      let mul = 1;
      let sub = 0;
      this[offset + i] = value & 255;
      while (--i >= 0 && (mul *= 256)) {
        if (value < 0 && sub === 0 && this[offset + i + 1] !== 0) {
          sub = 1;
        }
        this[offset + i] = (value / mul >> 0) - sub & 255;
      }
      return offset + byteLength2;
    };
    Buffer2.prototype.writeInt8 = function writeInt8(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 1, 127, -128);
      if (value < 0) value = 255 + value + 1;
      this[offset] = value & 255;
      return offset + 1;
    };
    Buffer2.prototype.writeInt16LE = function writeInt16LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      return offset + 2;
    };
    Buffer2.prototype.writeInt16BE = function writeInt16BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
      this[offset] = value >>> 8;
      this[offset + 1] = value & 255;
      return offset + 2;
    };
    Buffer2.prototype.writeInt32LE = function writeInt32LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      this[offset + 2] = value >>> 16;
      this[offset + 3] = value >>> 24;
      return offset + 4;
    };
    Buffer2.prototype.writeInt32BE = function writeInt32BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
      if (value < 0) value = 4294967295 + value + 1;
      this[offset] = value >>> 24;
      this[offset + 1] = value >>> 16;
      this[offset + 2] = value >>> 8;
      this[offset + 3] = value & 255;
      return offset + 4;
    };
    Buffer2.prototype.writeBigInt64LE = defineBigIntMethod(function writeBigInt64LE(value, offset = 0) {
      return wrtBigUInt64LE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    Buffer2.prototype.writeBigInt64BE = defineBigIntMethod(function writeBigInt64BE(value, offset = 0) {
      return wrtBigUInt64BE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    function checkIEEE754(buf, value, offset, ext, max, min) {
      if (offset + ext > buf.length) throw new RangeError("Index out of range");
      if (offset < 0) throw new RangeError("Index out of range");
    }
    function writeFloat(buf, value, offset, littleEndian, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        checkIEEE754(buf, value, offset, 4, 34028234663852886e22, -34028234663852886e22);
      }
      ieee754.write(buf, value, offset, littleEndian, 23, 4);
      return offset + 4;
    }
    Buffer2.prototype.writeFloatLE = function writeFloatLE(value, offset, noAssert) {
      return writeFloat(this, value, offset, true, noAssert);
    };
    Buffer2.prototype.writeFloatBE = function writeFloatBE(value, offset, noAssert) {
      return writeFloat(this, value, offset, false, noAssert);
    };
    function writeDouble(buf, value, offset, littleEndian, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        checkIEEE754(buf, value, offset, 8, 17976931348623157e292, -17976931348623157e292);
      }
      ieee754.write(buf, value, offset, littleEndian, 52, 8);
      return offset + 8;
    }
    Buffer2.prototype.writeDoubleLE = function writeDoubleLE(value, offset, noAssert) {
      return writeDouble(this, value, offset, true, noAssert);
    };
    Buffer2.prototype.writeDoubleBE = function writeDoubleBE(value, offset, noAssert) {
      return writeDouble(this, value, offset, false, noAssert);
    };
    Buffer2.prototype.copy = function copy(target, targetStart, start, end) {
      if (!Buffer2.isBuffer(target)) throw new TypeError("argument should be a Buffer");
      if (!start) start = 0;
      if (!end && end !== 0) end = this.length;
      if (targetStart >= target.length) targetStart = target.length;
      if (!targetStart) targetStart = 0;
      if (end > 0 && end < start) end = start;
      if (end === start) return 0;
      if (target.length === 0 || this.length === 0) return 0;
      if (targetStart < 0) {
        throw new RangeError("targetStart out of bounds");
      }
      if (start < 0 || start >= this.length) throw new RangeError("Index out of range");
      if (end < 0) throw new RangeError("sourceEnd out of bounds");
      if (end > this.length) end = this.length;
      if (target.length - targetStart < end - start) {
        end = target.length - targetStart + start;
      }
      const len = end - start;
      if (this === target && typeof Uint8Array.prototype.copyWithin === "function") {
        this.copyWithin(targetStart, start, end);
      } else {
        Uint8Array.prototype.set.call(
          target,
          this.subarray(start, end),
          targetStart
        );
      }
      return len;
    };
    Buffer2.prototype.fill = function fill(val, start, end, encoding) {
      if (typeof val === "string") {
        if (typeof start === "string") {
          encoding = start;
          start = 0;
          end = this.length;
        } else if (typeof end === "string") {
          encoding = end;
          end = this.length;
        }
        if (encoding !== void 0 && typeof encoding !== "string") {
          throw new TypeError("encoding must be a string");
        }
        if (typeof encoding === "string" && !Buffer2.isEncoding(encoding)) {
          throw new TypeError("Unknown encoding: " + encoding);
        }
        if (val.length === 1) {
          const code = val.charCodeAt(0);
          if (encoding === "utf8" && code < 128 || encoding === "latin1") {
            val = code;
          }
        }
      } else if (typeof val === "number") {
        val = val & 255;
      } else if (typeof val === "boolean") {
        val = Number(val);
      }
      if (start < 0 || this.length < start || this.length < end) {
        throw new RangeError("Out of range index");
      }
      if (end <= start) {
        return this;
      }
      start = start >>> 0;
      end = end === void 0 ? this.length : end >>> 0;
      if (!val) val = 0;
      let i;
      if (typeof val === "number") {
        for (i = start; i < end; ++i) {
          this[i] = val;
        }
      } else {
        const bytes = Buffer2.isBuffer(val) ? val : Buffer2.from(val, encoding);
        const len = bytes.length;
        if (len === 0) {
          throw new TypeError('The value "' + val + '" is invalid for argument "value"');
        }
        for (i = 0; i < end - start; ++i) {
          this[i + start] = bytes[i % len];
        }
      }
      return this;
    };
    var errors = {};
    function E(sym, getMessage, Base) {
      errors[sym] = class NodeError extends Base {
        constructor() {
          super();
          Object.defineProperty(this, "message", {
            value: getMessage.apply(this, arguments),
            writable: true,
            configurable: true
          });
          this.name = `${this.name} [${sym}]`;
          this.stack;
          delete this.name;
        }
        get code() {
          return sym;
        }
        set code(value) {
          Object.defineProperty(this, "code", {
            configurable: true,
            enumerable: true,
            value,
            writable: true
          });
        }
        toString() {
          return `${this.name} [${sym}]: ${this.message}`;
        }
      };
    }
    E(
      "ERR_BUFFER_OUT_OF_BOUNDS",
      function(name) {
        if (name) {
          return `${name} is outside of buffer bounds`;
        }
        return "Attempt to access memory outside buffer bounds";
      },
      RangeError
    );
    E(
      "ERR_INVALID_ARG_TYPE",
      function(name, actual) {
        return `The "${name}" argument must be of type number. Received type ${typeof actual}`;
      },
      TypeError
    );
    E(
      "ERR_OUT_OF_RANGE",
      function(str, range, input) {
        let msg = `The value of "${str}" is out of range.`;
        let received = input;
        if (Number.isInteger(input) && Math.abs(input) > 2 ** 32) {
          received = addNumericalSeparator(String(input));
        } else if (typeof input === "bigint") {
          received = String(input);
          if (input > BigInt(2) ** BigInt(32) || input < -(BigInt(2) ** BigInt(32))) {
            received = addNumericalSeparator(received);
          }
          received += "n";
        }
        msg += ` It must be ${range}. Received ${received}`;
        return msg;
      },
      RangeError
    );
    function addNumericalSeparator(val) {
      let res = "";
      let i = val.length;
      const start = val[0] === "-" ? 1 : 0;
      for (; i >= start + 4; i -= 3) {
        res = `_${val.slice(i - 3, i)}${res}`;
      }
      return `${val.slice(0, i)}${res}`;
    }
    function checkBounds(buf, offset, byteLength2) {
      validateNumber(offset, "offset");
      if (buf[offset] === void 0 || buf[offset + byteLength2] === void 0) {
        boundsError(offset, buf.length - (byteLength2 + 1));
      }
    }
    function checkIntBI(value, min, max, buf, offset, byteLength2) {
      if (value > max || value < min) {
        const n = typeof min === "bigint" ? "n" : "";
        let range;
        if (byteLength2 > 3) {
          if (min === 0 || min === BigInt(0)) {
            range = `>= 0${n} and < 2${n} ** ${(byteLength2 + 1) * 8}${n}`;
          } else {
            range = `>= -(2${n} ** ${(byteLength2 + 1) * 8 - 1}${n}) and < 2 ** ${(byteLength2 + 1) * 8 - 1}${n}`;
          }
        } else {
          range = `>= ${min}${n} and <= ${max}${n}`;
        }
        throw new errors.ERR_OUT_OF_RANGE("value", range, value);
      }
      checkBounds(buf, offset, byteLength2);
    }
    function validateNumber(value, name) {
      if (typeof value !== "number") {
        throw new errors.ERR_INVALID_ARG_TYPE(name, "number", value);
      }
    }
    function boundsError(value, length, type) {
      if (Math.floor(value) !== value) {
        validateNumber(value, type);
        throw new errors.ERR_OUT_OF_RANGE(type || "offset", "an integer", value);
      }
      if (length < 0) {
        throw new errors.ERR_BUFFER_OUT_OF_BOUNDS();
      }
      throw new errors.ERR_OUT_OF_RANGE(
        type || "offset",
        `>= ${type ? 1 : 0} and <= ${length}`,
        value
      );
    }
    var INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g;
    function base64clean(str) {
      str = str.split("=")[0];
      str = str.trim().replace(INVALID_BASE64_RE, "");
      if (str.length < 2) return "";
      while (str.length % 4 !== 0) {
        str = str + "=";
      }
      return str;
    }
    function utf8ToBytes(string, units) {
      units = units || Infinity;
      let codePoint;
      const length = string.length;
      let leadSurrogate = null;
      const bytes = [];
      for (let i = 0; i < length; ++i) {
        codePoint = string.charCodeAt(i);
        if (codePoint > 55295 && codePoint < 57344) {
          if (!leadSurrogate) {
            if (codePoint > 56319) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              continue;
            } else if (i + 1 === length) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              continue;
            }
            leadSurrogate = codePoint;
            continue;
          }
          if (codePoint < 56320) {
            if ((units -= 3) > -1) bytes.push(239, 191, 189);
            leadSurrogate = codePoint;
            continue;
          }
          codePoint = (leadSurrogate - 55296 << 10 | codePoint - 56320) + 65536;
        } else if (leadSurrogate) {
          if ((units -= 3) > -1) bytes.push(239, 191, 189);
        }
        leadSurrogate = null;
        if (codePoint < 128) {
          if ((units -= 1) < 0) break;
          bytes.push(codePoint);
        } else if (codePoint < 2048) {
          if ((units -= 2) < 0) break;
          bytes.push(
            codePoint >> 6 | 192,
            codePoint & 63 | 128
          );
        } else if (codePoint < 65536) {
          if ((units -= 3) < 0) break;
          bytes.push(
            codePoint >> 12 | 224,
            codePoint >> 6 & 63 | 128,
            codePoint & 63 | 128
          );
        } else if (codePoint < 1114112) {
          if ((units -= 4) < 0) break;
          bytes.push(
            codePoint >> 18 | 240,
            codePoint >> 12 & 63 | 128,
            codePoint >> 6 & 63 | 128,
            codePoint & 63 | 128
          );
        } else {
          throw new Error("Invalid code point");
        }
      }
      return bytes;
    }
    function asciiToBytes(str) {
      const byteArray = [];
      for (let i = 0; i < str.length; ++i) {
        byteArray.push(str.charCodeAt(i) & 255);
      }
      return byteArray;
    }
    function utf16leToBytes(str, units) {
      let c, hi, lo;
      const byteArray = [];
      for (let i = 0; i < str.length; ++i) {
        if ((units -= 2) < 0) break;
        c = str.charCodeAt(i);
        hi = c >> 8;
        lo = c % 256;
        byteArray.push(lo);
        byteArray.push(hi);
      }
      return byteArray;
    }
    function base64ToBytes(str) {
      return base64.toByteArray(base64clean(str));
    }
    function blitBuffer(src, dst, offset, length) {
      let i;
      for (i = 0; i < length; ++i) {
        if (i + offset >= dst.length || i >= src.length) break;
        dst[i + offset] = src[i];
      }
      return i;
    }
    function isInstance(obj, type) {
      return obj instanceof type || obj != null && obj.constructor != null && obj.constructor.name != null && obj.constructor.name === type.name;
    }
    function numberIsNaN(obj) {
      return obj !== obj;
    }
    var hexSliceLookupTable = (function() {
      const alphabet = "0123456789abcdef";
      const table = new Array(256);
      for (let i = 0; i < 16; ++i) {
        const i16 = i * 16;
        for (let j = 0; j < 16; ++j) {
          table[i16 + j] = alphabet[i] + alphabet[j];
        }
      }
      return table;
    })();
    function defineBigIntMethod(fn) {
      return typeof BigInt === "undefined" ? BufferBigIntNotDefined : fn;
    }
    function BufferBigIntNotDefined() {
      throw new Error("BigInt not supported");
    }
  }
});

// node_modules/@stdlib/buffer/ctor/lib/main.js
var require_main134 = __commonJS({
  "node_modules/@stdlib/buffer/ctor/lib/main.js"(exports, module) {
    "use strict";
    var ctor = require_buffer2().Buffer;
    module.exports = ctor;
  }
});

// node_modules/@stdlib/buffer/ctor/lib/polyfill.js
var require_polyfill19 = __commonJS({
  "node_modules/@stdlib/buffer/ctor/lib/polyfill.js"(exports, module) {
    "use strict";
    function polyfill() {
      throw new Error("not implemented");
    }
    module.exports = polyfill;
  }
});

// node_modules/@stdlib/buffer/ctor/lib/index.js
var require_lib149 = __commonJS({
  "node_modules/@stdlib/buffer/ctor/lib/index.js"(exports, module) {
    "use strict";
    var hasNodeBufferSupport = require_lib148();
    var main = require_main134();
    var polyfill = require_polyfill19();
    var ctor;
    if (hasNodeBufferSupport()) {
      ctor = main;
    } else {
      ctor = polyfill;
    }
    module.exports = ctor;
  }
});

// node_modules/@stdlib/ndarray/base/buffer-ctors/lib/ctors.js
var require_ctors3 = __commonJS({
  "node_modules/@stdlib/ndarray/base/buffer-ctors/lib/ctors.js"(exports, module) {
    "use strict";
    var Buffer2 = require_lib149();
    var Float64Array2 = require_lib51();
    var Float32Array2 = require_lib101();
    var Int16Array2 = require_lib114();
    var Int32Array2 = require_lib109();
    var Int8Array2 = require_lib122();
    var Uint16Array2 = require_lib46();
    var Uint32Array2 = require_lib104();
    var Uint8Array2 = require_lib42();
    var Uint8ClampedArray2 = require_lib117();
    var Complex64Array = require_lib139();
    var Complex128Array = require_lib140();
    var BooleanArray = require_lib141();
    var ctors = {
      "binary": Buffer2,
      "float64": Float64Array2,
      "float32": Float32Array2,
      "generic": Array,
      // TODO: replace with `stdlib` pkg
      "int16": Int16Array2,
      "int32": Int32Array2,
      "int8": Int8Array2,
      "uint16": Uint16Array2,
      "uint32": Uint32Array2,
      "uint8": Uint8Array2,
      "uint8c": Uint8ClampedArray2,
      "complex64": Complex64Array,
      "complex128": Complex128Array,
      "bool": BooleanArray
    };
    module.exports = ctors;
  }
});

// node_modules/@stdlib/ndarray/base/buffer-ctors/lib/main.js
var require_main135 = __commonJS({
  "node_modules/@stdlib/ndarray/base/buffer-ctors/lib/main.js"(exports, module) {
    "use strict";
    var table = require_ctors3();
    function ctors(dtype) {
      return table[dtype] || null;
    }
    module.exports = ctors;
  }
});

// node_modules/@stdlib/ndarray/base/buffer-ctors/lib/index.js
var require_lib150 = __commonJS({
  "node_modules/@stdlib/ndarray/base/buffer-ctors/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main135();
    module.exports = main;
  }
});

// node_modules/@stdlib/buffer/alloc-unsafe/lib/has_alloc_unsafe.js
var require_has_alloc_unsafe = __commonJS({
  "node_modules/@stdlib/buffer/alloc-unsafe/lib/has_alloc_unsafe.js"(exports, module) {
    "use strict";
    var isFunction = require_lib35();
    var Buffer2 = require_lib149();
    var bool = isFunction(Buffer2.allocUnsafe);
    module.exports = bool;
  }
});

// node_modules/@stdlib/buffer/alloc-unsafe/lib/main.js
var require_main136 = __commonJS({
  "node_modules/@stdlib/buffer/alloc-unsafe/lib/main.js"(exports, module) {
    "use strict";
    var isNonNegativeInteger = require_lib123();
    var format = require_lib3();
    var Buffer2 = require_lib149();
    function allocUnsafe(size) {
      if (!isNonNegativeInteger(size)) {
        throw new TypeError(format("invalid argument. Must provide a nonnegative integer. Value: `%s`.", size));
      }
      return Buffer2.allocUnsafe(size);
    }
    module.exports = allocUnsafe;
  }
});

// node_modules/@stdlib/buffer/alloc-unsafe/lib/polyfill.js
var require_polyfill20 = __commonJS({
  "node_modules/@stdlib/buffer/alloc-unsafe/lib/polyfill.js"(exports, module) {
    "use strict";
    var isNonNegativeInteger = require_lib123();
    var format = require_lib3();
    var Buffer2 = require_lib149();
    function allocUnsafe(size) {
      if (!isNonNegativeInteger(size)) {
        throw new TypeError(format("invalid argument. Must provide a nonnegative integer. Value: `%s`.", size));
      }
      return new Buffer2(size);
    }
    module.exports = allocUnsafe;
  }
});

// node_modules/@stdlib/buffer/alloc-unsafe/lib/index.js
var require_lib151 = __commonJS({
  "node_modules/@stdlib/buffer/alloc-unsafe/lib/index.js"(exports, module) {
    "use strict";
    var hasAllocUnsafe = require_has_alloc_unsafe();
    var main = require_main136();
    var polyfill = require_polyfill20();
    var allocUnsafe;
    if (hasAllocUnsafe) {
      allocUnsafe = main;
    } else {
      allocUnsafe = polyfill;
    }
    module.exports = allocUnsafe;
  }
});

// node_modules/@stdlib/ndarray/base/buffer/lib/zeros.js
var require_zeros = __commonJS({
  "node_modules/@stdlib/ndarray/base/buffer/lib/zeros.js"(exports, module) {
    "use strict";
    function zeros(v) {
      var i;
      for (i = 0; i < v.length; i++) {
        v[i] = 0;
      }
      return v;
    }
    module.exports = zeros;
  }
});

// node_modules/@stdlib/ndarray/base/buffer/lib/main.js
var require_main137 = __commonJS({
  "node_modules/@stdlib/ndarray/base/buffer/lib/main.js"(exports, module) {
    "use strict";
    var bufferCtors = require_lib150();
    var allocUnsafe = require_lib151();
    var zeros = require_zeros();
    function generic(size) {
      var buf;
      var i;
      buf = [];
      for (i = 0; i < size; i++) {
        buf.push(0);
      }
      return buf;
    }
    function binary(size) {
      return zeros(allocUnsafe(size));
    }
    function typedarray(dtype, size) {
      var ctor = bufferCtors(dtype);
      if (ctor) {
        return new ctor(size);
      }
      return null;
    }
    function buffer(dtype, size) {
      if (dtype === "generic") {
        return generic(size);
      }
      if (dtype === "binary") {
        return binary(size);
      }
      return typedarray(dtype, size);
    }
    module.exports = buffer;
  }
});

// node_modules/@stdlib/ndarray/base/buffer/lib/index.js
var require_lib152 = __commonJS({
  "node_modules/@stdlib/ndarray/base/buffer/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main137();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/tools/array-like-function/lib/main.js
var require_main138 = __commonJS({
  "node_modules/@stdlib/assert/tools/array-like-function/lib/main.js"(exports, module) {
    "use strict";
    var isArrayLike = require_lib147();
    var format = require_lib3();
    function arraylikefcn(predicate) {
      if (typeof predicate !== "function") {
        throw new TypeError(format("invalid argument. Must provide a function. Value: `%s`.", predicate));
      }
      return every;
      function every(value) {
        var len;
        var i;
        if (!isArrayLike(value)) {
          return false;
        }
        len = value.length;
        if (len === 0) {
          return false;
        }
        for (i = 0; i < len; i++) {
          if (predicate(value[i]) === false) {
            return false;
          }
        }
        return true;
      }
    }
    module.exports = arraylikefcn;
  }
});

// node_modules/@stdlib/assert/tools/array-like-function/lib/index.js
var require_lib153 = __commonJS({
  "node_modules/@stdlib/assert/tools/array-like-function/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main138();
    module.exports = main;
  }
});

// node_modules/@stdlib/assert/is-nonnegative-integer-array/lib/index.js
var require_lib154 = __commonJS({
  "node_modules/@stdlib/assert/is-nonnegative-integer-array/lib/index.js"(exports, module) {
    "use strict";
    var isNonNegativeInteger = require_lib123();
    var setReadOnly = require_lib5();
    var arrayfun = require_lib153();
    var isPrimitiveArray = arrayfun(isNonNegativeInteger.isPrimitive);
    var isObjectArray = arrayfun(isNonNegativeInteger.isObject);
    var isNonNegativeIntegerArray = arrayfun(isNonNegativeInteger);
    setReadOnly(isNonNegativeIntegerArray, "primitives", isPrimitiveArray);
    setReadOnly(isNonNegativeIntegerArray, "objects", isObjectArray);
    module.exports = isNonNegativeIntegerArray;
  }
});

// node_modules/@stdlib/assert/is-integer-array/lib/index.js
var require_lib155 = __commonJS({
  "node_modules/@stdlib/assert/is-integer-array/lib/index.js"(exports, module) {
    "use strict";
    var isInteger = require_lib65();
    var setReadOnly = require_lib5();
    var arrayfun = require_lib153();
    var isPrimitiveArray = arrayfun(isInteger.isPrimitive);
    var isObjectArray = arrayfun(isInteger.isObject);
    var isIntegerArray = arrayfun(isInteger);
    setReadOnly(isIntegerArray, "primitives", isPrimitiveArray);
    setReadOnly(isIntegerArray, "objects", isObjectArray);
    module.exports = isIntegerArray;
  }
});

// node_modules/@stdlib/ndarray/base/assert/is-order/lib/main.js
var require_main139 = __commonJS({
  "node_modules/@stdlib/ndarray/base/assert/is-order/lib/main.js"(exports, module) {
    "use strict";
    var orders = require_lib76();
    var ORDERS = orders();
    var len = ORDERS.length;
    function isOrder(v) {
      var i;
      for (i = 0; i < len; i++) {
        if (v === ORDERS[i]) {
          return true;
        }
      }
      return false;
    }
    module.exports = isOrder;
  }
});

// node_modules/@stdlib/ndarray/base/assert/is-order/lib/index.js
var require_lib156 = __commonJS({
  "node_modules/@stdlib/ndarray/base/assert/is-order/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main139();
    module.exports = main;
  }
});

// node_modules/@stdlib/array/base/assert/contains/lib/main.js
var require_main140 = __commonJS({
  "node_modules/@stdlib/array/base/assert/contains/lib/main.js"(exports, module) {
    "use strict";
    var isAccessorArray = require_lib83();
    var accessorGetter = require_lib84();
    var getter = require_lib86();
    var dtype = require_lib142();
    function contains(x, value) {
      var len;
      var get;
      var dt;
      var i;
      dt = dtype(x);
      if (isAccessorArray(x)) {
        get = accessorGetter(dt);
      } else {
        get = getter(dt);
      }
      len = x.length;
      for (i = 0; i < len; i++) {
        if (get(x, i) === value) {
          return true;
        }
      }
      return false;
    }
    module.exports = contains;
  }
});

// node_modules/@stdlib/array/base/assert/contains/lib/factory.js
var require_factory = __commonJS({
  "node_modules/@stdlib/array/base/assert/contains/lib/factory.js"(exports, module) {
    "use strict";
    var isCollection = require_lib71();
    var isAccessorArray = require_lib83();
    var accessorGetter = require_lib84();
    var dtype = require_lib142();
    var format = require_lib3();
    function factory(x) {
      var get;
      var len;
      var dt;
      if (!isCollection(x)) {
        throw new TypeError(format("invalid argument. Must provide an array-like object. Value: `%s`.", x));
      }
      dt = dtype(x);
      if (isAccessorArray(x)) {
        get = accessorGetter(dt);
      }
      len = x.length;
      return get === void 0 ? contains : accessors;
      function contains(value) {
        var i;
        for (i = 0; i < len; i++) {
          if (x[i] === value) {
            return true;
          }
        }
        return false;
      }
      function accessors(value) {
        var i;
        for (i = 0; i < len; i++) {
          if (get(x, i) === value) {
            return true;
          }
        }
        return false;
      }
    }
    module.exports = factory;
  }
});

// node_modules/@stdlib/array/base/assert/contains/lib/index.js
var require_lib157 = __commonJS({
  "node_modules/@stdlib/array/base/assert/contains/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main140();
    var factory = require_factory();
    setReadOnly(main, "factory", factory);
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/assert/is-data-type/lib/main.js
var require_main141 = __commonJS({
  "node_modules/@stdlib/ndarray/base/assert/is-data-type/lib/main.js"(exports, module) {
    "use strict";
    var contains = require_lib157().factory;
    var dtypes = require_lib74();
    var isDataType = contains(dtypes());
    module.exports = isDataType;
  }
});

// node_modules/@stdlib/ndarray/base/assert/is-data-type/lib/index.js
var require_lib158 = __commonJS({
  "node_modules/@stdlib/ndarray/base/assert/is-data-type/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main141();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/assert/is-buffer-length-compatible/lib/main.js
var require_main142 = __commonJS({
  "node_modules/@stdlib/ndarray/base/assert/is-buffer-length-compatible/lib/main.js"(exports, module) {
    "use strict";
    var minmax = require_lib23();
    function isBufferLengthCompatible(len, shape, strides, offset) {
      var buf = minmax(shape, strides, offset);
      return buf[0] >= 0 && buf[1] < len;
    }
    module.exports = isBufferLengthCompatible;
  }
});

// node_modules/@stdlib/ndarray/base/assert/is-buffer-length-compatible/lib/index.js
var require_lib159 = __commonJS({
  "node_modules/@stdlib/ndarray/base/assert/is-buffer-length-compatible/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main142();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/defaults/lib/main.js
var require_main143 = __commonJS({
  "node_modules/@stdlib/ndarray/defaults/lib/main.js"(exports, module) {
    "use strict";
    function defaults() {
      return {
        // Data types:
        "dtypes": {
          "default": "float64",
          "numeric": "float64",
          "real": "float64",
          "floating_point": "float64",
          "real_floating_point": "float64",
          "complex_floating_point": "complex128",
          "integer": "int32",
          "signed_integer": "int32",
          "unsigned_integer": "uint32",
          "boolean": "bool"
        },
        // Memory layout:
        "order": "row-major",
        // Casting mode:
        "casting": "safe",
        // Index mode:
        "index_mode": "throw"
      };
    }
    module.exports = defaults;
  }
});

// node_modules/@stdlib/ndarray/defaults/lib/get.js
var require_get2 = __commonJS({
  "node_modules/@stdlib/ndarray/defaults/lib/get.js"(exports, module) {
    "use strict";
    var defaults = require_main143();
    var DEFAULTS = defaults();
    var HASH = {
      "dtypes.default": DEFAULTS.dtypes.default,
      "dtypes.numeric": DEFAULTS.dtypes.numeric,
      "dtypes.real": DEFAULTS.dtypes.real,
      "dtypes.floating_point": DEFAULTS.dtypes.floating_point,
      "dtypes.real_floating_point": DEFAULTS.dtypes.real_floating_point,
      "dtypes.complex_floating_point": DEFAULTS.dtypes.complex_floating_point,
      "dtypes.integer": DEFAULTS.dtypes.integer,
      "dtypes.signed_integer": DEFAULTS.dtypes.signed_integer,
      "dtypes.unsigned_integer": DEFAULTS.dtypes.unsigned_integer,
      "dtypes.boolean": DEFAULTS.dtypes.boolean,
      "order": DEFAULTS.order,
      "casting": DEFAULTS.casting,
      "index_mode": DEFAULTS.index_mode
    };
    function get(name) {
      var v = HASH[name];
      return v === void 0 ? null : v;
    }
    module.exports = get;
  }
});

// node_modules/@stdlib/ndarray/defaults/lib/index.js
var require_lib160 = __commonJS({
  "node_modules/@stdlib/ndarray/defaults/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main143();
    var get = require_get2();
    setReadOnly(main, "get", get);
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/inherit/lib/validate.js
var require_validate = __commonJS({
  "node_modules/@stdlib/utils/inherit/lib/validate.js"(exports, module) {
    "use strict";
    var format = require_lib3();
    function validate(value) {
      var type = typeof value;
      if (value === null || type !== "object" && type !== "function") {
        return new TypeError(format("invalid argument. A provided constructor must be either an object (except null) or a function. Value: `%s`.", value));
      }
      return null;
    }
    module.exports = validate;
  }
});

// node_modules/@stdlib/utils/inherit/lib/native.js
var require_native3 = __commonJS({
  "node_modules/@stdlib/utils/inherit/lib/native.js"(exports, module) {
    "use strict";
    module.exports = Object.create;
  }
});

// node_modules/@stdlib/utils/inherit/lib/polyfill.js
var require_polyfill21 = __commonJS({
  "node_modules/@stdlib/utils/inherit/lib/polyfill.js"(exports, module) {
    "use strict";
    function Ctor() {
    }
    function createObject(proto) {
      Ctor.prototype = proto;
      return new Ctor();
    }
    module.exports = createObject;
  }
});

// node_modules/@stdlib/utils/inherit/lib/detect.js
var require_detect3 = __commonJS({
  "node_modules/@stdlib/utils/inherit/lib/detect.js"(exports, module) {
    "use strict";
    var builtin = require_native3();
    var polyfill = require_polyfill21();
    var createObject;
    if (typeof builtin === "function") {
      createObject = builtin;
    } else {
      createObject = polyfill;
    }
    module.exports = createObject;
  }
});

// node_modules/@stdlib/utils/inherit/lib/main.js
var require_main144 = __commonJS({
  "node_modules/@stdlib/utils/inherit/lib/main.js"(exports, module) {
    "use strict";
    var defineProperty = require_lib4();
    var format = require_lib3();
    var validate = require_validate();
    var createObject = require_detect3();
    function inherit(ctor, superCtor) {
      var err = validate(ctor);
      if (err) {
        throw err;
      }
      err = validate(superCtor);
      if (err) {
        throw err;
      }
      if (typeof superCtor.prototype === "undefined") {
        throw new TypeError(format("invalid argument. Second argument must have a prototype from which another object can inherit. Value: `%s`.", superCtor.prototype));
      }
      ctor.prototype = createObject(superCtor.prototype);
      defineProperty(ctor.prototype, "constructor", {
        "configurable": true,
        "enumerable": false,
        "writable": true,
        "value": ctor
      });
      return ctor;
    }
    module.exports = inherit;
  }
});

// node_modules/@stdlib/utils/inherit/lib/index.js
var require_lib161 = __commonJS({
  "node_modules/@stdlib/utils/inherit/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main144();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/clamp-index/lib/main.js
var require_main145 = __commonJS({
  "node_modules/@stdlib/ndarray/base/clamp-index/lib/main.js"(exports, module) {
    "use strict";
    function clampIndex(idx, max) {
      if (idx < 0) {
        return 0;
      }
      if (idx > max) {
        return max;
      }
      return idx;
    }
    module.exports = clampIndex;
  }
});

// node_modules/@stdlib/ndarray/base/clamp-index/lib/index.js
var require_lib162 = __commonJS({
  "node_modules/@stdlib/ndarray/base/clamp-index/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main145();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/wrap-index/lib/main.js
var require_main146 = __commonJS({
  "node_modules/@stdlib/ndarray/base/wrap-index/lib/main.js"(exports, module) {
    "use strict";
    function wrapIndex(idx, max) {
      var mp1 = max + 1;
      if (idx < 0) {
        idx += mp1;
        if (idx < 0) {
          idx %= mp1;
          if (idx !== 0) {
            idx += mp1;
          }
        }
        return idx;
      }
      if (idx > max) {
        idx -= mp1;
        if (idx > max) {
          idx %= mp1;
        }
        return idx;
      }
      return idx;
    }
    module.exports = wrapIndex;
  }
});

// node_modules/@stdlib/ndarray/base/wrap-index/lib/index.js
var require_lib163 = __commonJS({
  "node_modules/@stdlib/ndarray/base/wrap-index/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main146();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/normalize-index/lib/main.js
var require_main147 = __commonJS({
  "node_modules/@stdlib/ndarray/base/normalize-index/lib/main.js"(exports, module) {
    "use strict";
    function normalizeIndex(idx, max) {
      if (idx < 0) {
        idx += max + 1;
        if (idx < 0) {
          return -1;
        }
        return idx;
      }
      if (idx > max) {
        return -1;
      }
      return idx;
    }
    module.exports = normalizeIndex;
  }
});

// node_modules/@stdlib/ndarray/base/normalize-index/lib/index.js
var require_lib164 = __commonJS({
  "node_modules/@stdlib/ndarray/base/normalize-index/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main147();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/assert/is-index-mode/lib/main.js
var require_main148 = __commonJS({
  "node_modules/@stdlib/ndarray/base/assert/is-index-mode/lib/main.js"(exports, module) {
    "use strict";
    var contains = require_lib157().factory;
    var modes = require_lib77();
    var isIndexMode = contains(modes());
    module.exports = isIndexMode;
  }
});

// node_modules/@stdlib/ndarray/base/assert/is-index-mode/lib/index.js
var require_lib165 = __commonJS({
  "node_modules/@stdlib/ndarray/base/assert/is-index-mode/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main148();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/ind/lib/factory.js
var require_factory2 = __commonJS({
  "node_modules/@stdlib/ndarray/base/ind/lib/factory.js"(exports, module) {
    "use strict";
    var clampIndex = require_lib162();
    var wrapIndex = require_lib163();
    var normalize = require_lib164();
    var isIndexMode = require_lib165();
    var format = require_lib3();
    var TABLE = {
      "wrap": wrapIndex,
      "clamp": clampIndex,
      "normalize": normalizeIndex,
      "throw": throwIfOutOfBounds
    };
    function throwIfOutOfBounds(idx, max) {
      if (idx < 0 || idx > max) {
        throw new RangeError(format("invalid argument. Index must resolve to a value on the interval: [0, %d]. Value: `%d`.", max, idx));
      }
      return idx;
    }
    function normalizeIndex(idx, max) {
      var index = normalize(idx, max);
      if (index < 0 || index > max) {
        throw new RangeError(format("invalid argument. Index must resolve to a value on the interval: [0, %d]. Value: `%d`.", max, idx));
      }
      return index;
    }
    function factory(mode) {
      if (!isIndexMode(mode)) {
        throw new TypeError(format("invalid argument. First argument must be a recognized index mode. Value: `%s`.", mode));
      }
      return TABLE[mode];
    }
    module.exports = factory;
  }
});

// node_modules/@stdlib/ndarray/base/ind/lib/main.js
var require_main149 = __commonJS({
  "node_modules/@stdlib/ndarray/base/ind/lib/main.js"(exports, module) {
    "use strict";
    var clampIndex = require_lib162();
    var wrapIndex = require_lib163();
    var normalizeIndex = require_lib164();
    var format = require_lib3();
    function ind(idx, max, mode) {
      var index;
      if (mode === "clamp") {
        return clampIndex(idx, max);
      }
      if (mode === "wrap") {
        return wrapIndex(idx, max);
      }
      index = idx;
      if (mode === "normalize") {
        index = normalizeIndex(index, max);
      }
      if (index < 0 || index > max) {
        throw new RangeError(format("invalid argument. Index must resolve to a value on the interval: [0, %d]. Value: `%d`.", max, idx));
      }
      return index;
    }
    module.exports = ind;
  }
});

// node_modules/@stdlib/ndarray/base/ind/lib/index.js
var require_lib166 = __commonJS({
  "node_modules/@stdlib/ndarray/base/ind/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var factory = require_factory2();
    var main = require_main149();
    setReadOnly(main, "factory", factory);
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/ctor/lib/iget.js
var require_iget2 = __commonJS({
  "node_modules/@stdlib/ndarray/ctor/lib/iget.js"(exports, module) {
    "use strict";
    var isInteger = require_lib65().isPrimitive;
    var getIndex = require_lib166();
    var parent = require_lib79();
    var format = require_lib3();
    var base = parent.prototype.iget;
    function iget(idx) {
      if (this._ndims > 0) {
        if (!isInteger(idx)) {
          throw new TypeError(format("invalid argument. Index must be an integer. Value: `%s`.", idx));
        }
        idx = getIndex(idx, this._length - 1, this._mode);
        return base.call(this, idx);
      }
      return base.call(this);
    }
    module.exports = iget;
  }
});

// node_modules/@stdlib/ndarray/ctor/lib/iset.js
var require_iset2 = __commonJS({
  "node_modules/@stdlib/ndarray/ctor/lib/iset.js"(exports, module) {
    "use strict";
    var isInteger = require_lib65().isPrimitive;
    var getIndex = require_lib166();
    var parent = require_lib79();
    var format = require_lib3();
    var base = parent.prototype.iset;
    function iset(idx, v) {
      if (this._flags.READONLY) {
        throw new Error("invalid invocation. Cannot write to a read-only array.");
      }
      if (this._ndims > 0) {
        if (!isInteger(idx)) {
          throw new TypeError(format("invalid argument. Index must be an integer. Value: `%s`.", idx));
        }
        idx = getIndex(idx, this._length - 1, this._mode);
        base.call(this, idx, v);
      } else {
        base.call(this, idx);
      }
      return this;
    }
    module.exports = iset;
  }
});

// node_modules/@stdlib/ndarray/ctor/lib/get.js
var require_get3 = __commonJS({
  "node_modules/@stdlib/ndarray/ctor/lib/get.js"(exports, module) {
    "use strict";
    var isInteger = require_lib65().isPrimitive;
    var getIndex = require_lib166();
    var format = require_lib3();
    function get() {
      var idx;
      var ind;
      var M;
      var i;
      if (arguments.length !== this._ndims) {
        throw new RangeError(format("invalid arguments. Number of indices must match the number of dimensions. ndims: `%u`. nargs: `%u`.", this._ndims, arguments.length));
      }
      idx = this._offset;
      M = this._submode.length;
      for (i = 0; i < arguments.length; i++) {
        if (!isInteger(arguments[i])) {
          throw new TypeError(format("invalid argument. Indices must be integer valued. Argument: `%u`. Value: `%s`.", i, arguments[i]));
        }
        ind = getIndex(arguments[i], this._shape[i] - 1, this._submode[i % M]);
        idx += this._strides[i] * ind;
      }
      if (this._accessors) {
        return this._buffer.get(idx);
      }
      return this._buffer[idx];
    }
    module.exports = get;
  }
});

// node_modules/@stdlib/ndarray/ctor/lib/set.js
var require_set2 = __commonJS({
  "node_modules/@stdlib/ndarray/ctor/lib/set.js"(exports, module) {
    "use strict";
    var isInteger = require_lib65().isPrimitive;
    var getIndex = require_lib166();
    var format = require_lib3();
    function set() {
      var idx;
      var ind;
      var M;
      var i;
      if (this._flags.READONLY) {
        throw new Error("invalid invocation. Cannot write to a read-only array.");
      }
      if (arguments.length !== this._ndims + 1) {
        throw new RangeError(format("invalid arguments. Number of indices must match the number of dimensions. ndims: `%u`. nargs: `%u`.", this._ndims, arguments.length));
      }
      idx = this._offset;
      M = this._submode.length;
      for (i = 0; i < arguments.length - 1; i++) {
        if (!isInteger(arguments[i])) {
          throw new TypeError(format("invalid argument. Indices must be integer valued. Argument: `%i`. Value: `%s`.", i, arguments[i]));
        }
        ind = getIndex(arguments[i], this._shape[i] - 1, this._submode[i % M]);
        idx += this._strides[i] * ind;
      }
      if (this._accessors) {
        this._buffer.set(arguments[i], idx);
      } else {
        this._buffer[idx] = arguments[i];
      }
      return this;
    }
    module.exports = set;
  }
});

// node_modules/@stdlib/ndarray/ctor/lib/copy_array.js
var require_copy_array = __commonJS({
  "node_modules/@stdlib/ndarray/ctor/lib/copy_array.js"(exports, module) {
    "use strict";
    function copy(arr, len) {
      var out;
      var i;
      out = [];
      for (i = 0; i < len; i++) {
        out.push(arr[i]);
      }
      return out;
    }
    module.exports = copy;
  }
});

// node_modules/@stdlib/ndarray/ctor/lib/validate.js
var require_validate2 = __commonJS({
  "node_modules/@stdlib/ndarray/ctor/lib/validate.js"(exports, module) {
    "use strict";
    var isObject = require_lib146();
    var hasOwnProp = require_lib12();
    var isArrayLikeObject = require_lib9();
    var isIndexMode = require_lib165();
    var isBoolean = require_lib16().isPrimitive;
    var format = require_lib3();
    function validate(opts, options) {
      var i;
      if (!isObject(options)) {
        return new TypeError(format("invalid argument. Options argument must be an object. Value: `%s`.", options));
      }
      if (hasOwnProp(options, "mode")) {
        opts.mode = options.mode;
        if (!isIndexMode(opts.mode)) {
          return new TypeError(format("invalid option. `%s` option must be a recognized mode. Option: `%s`.", "mode", opts.mode));
        }
      }
      if (hasOwnProp(options, "submode")) {
        opts.submode = options.submode;
        if (!isArrayLikeObject(opts.submode)) {
          return new TypeError(format("invalid option. `%s` option must be an array containing recognized modes. Option: `%s`.", "submode", opts.submode));
        }
        if (opts.submode.length === 0) {
          return new TypeError(format("invalid option. `%s` option must be an array containing recognized modes. Option: `%s`.", "submode", opts.submode.join(",")));
        }
        for (i = 0; i < opts.submode.length; i++) {
          if (!isIndexMode(opts.submode[i])) {
            return new TypeError(format("invalid option. Each submode must be a recognized mode. Option: `%s`.", opts.submode[i]));
          }
        }
        opts.submode = opts.submode.slice();
      }
      if (hasOwnProp(options, "readonly")) {
        opts.readonly = options.readonly;
        if (!isBoolean(opts.readonly)) {
          return new TypeError(format("invalid option. `%s` option must be a boolean. Option: `%s`.", "readonly", opts.readonly));
        }
      }
      return null;
    }
    module.exports = validate;
  }
});

// node_modules/@stdlib/ndarray/ctor/lib/main.js
var require_main150 = __commonJS({
  "node_modules/@stdlib/ndarray/ctor/lib/main.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var isCollection = require_lib71();
    var isNonNegativeIntegerArray = require_lib154().primitives;
    var isNonNegativeInteger = require_lib123().isPrimitive;
    var isIntegerArray = require_lib155().primitives;
    var isFunction = require_lib35();
    var isOrder = require_lib156();
    var isDataType = require_lib158();
    var isBufferLengthCompatible = require_lib159();
    var numel = require_lib88();
    var parent = require_lib79();
    var defaults = require_lib160();
    var inherit = require_lib161();
    var format = require_lib3();
    var iget = require_iget2();
    var iset = require_iset2();
    var get = require_get3();
    var set = require_set2();
    var copy = require_copy_array();
    var validate = require_validate2();
    var MAX_DIMS = 32767 | 0;
    var INDEX_MODE = defaults.get("index_mode");
    var READONLY = false;
    function ndarray(dtype, buffer, shape, strides, offset, order, options) {
      var ndims;
      var opts;
      var err;
      var sh;
      var st;
      if (!(this instanceof ndarray)) {
        if (arguments.length < 7) {
          return new ndarray(dtype, buffer, shape, strides, offset, order);
        }
        return new ndarray(dtype, buffer, shape, strides, offset, order, options);
      }
      if (!isDataType(dtype)) {
        throw new TypeError(format("invalid argument. First argument must be a supported ndarray data type. Value: `%s`.", dtype));
      }
      if (!isCollection(buffer)) {
        throw new TypeError(format("invalid argument. Second argument must be an array-like object, typed-array-like, or a Buffer. Value: `%s`.", buffer));
      } else if (buffer.get && buffer.set && (!isFunction(buffer.get) || !isFunction(buffer.set))) {
        throw new TypeError(format("invalid argument. Second argument `get` and `set` properties must be functions. Value: `%s`.", buffer));
      }
      if (!isNonNegativeIntegerArray(shape)) {
        if (!isCollection(shape) || shape.length > 0) {
          throw new TypeError(format("invalid argument. Third argument must be an array-like object containing nonnegative integers. Value: `%s`.", shape));
        }
      }
      ndims = shape.length;
      if (ndims > MAX_DIMS) {
        throw new RangeError(format("invalid argument. Number of dimensions must not exceed %u due to stack limits. Value: `%u`.", MAX_DIMS, ndims));
      }
      if (!isIntegerArray(strides)) {
        throw new TypeError(format("invalid argument. Fourth argument must be an array-like object containing integers. Value: `%s`.", strides));
      }
      if (ndims > 0) {
        if (strides.length !== ndims) {
          throw new RangeError(format("invalid argument. Fourth argument length must match the number of dimensions. Expected number of dimensions: `%u`. Strides length: `%u`.", ndims, strides.length));
        }
      } else if (strides.length !== 1) {
        throw new RangeError("invalid argument. Fourth argument length must be equal to 1 when creating a zero-dimensional ndarray.");
      } else if (strides[0] !== 0) {
        throw new RangeError(format("invalid argument. Fourth argument must contain a single element equal to 0. Value: `%d`.", strides[0]));
      }
      if (!isNonNegativeInteger(offset)) {
        throw new TypeError(format("invalid argument. Fifth argument must be a nonnegative integer. Value: `%s`.", offset));
      }
      if (!isOrder(order)) {
        throw new TypeError(format("invalid argument. Sixth argument must be a supported order. Value: `%s`.", order));
      }
      if (ndims > 0 && !isBufferLengthCompatible(buffer.length, shape, strides, offset) && numel(shape) > 0) {
        throw new Error("invalid arguments. Input buffer is incompatible with the specified meta data. Ensure that the offset is valid with regard to the strides array and that the buffer has enough elements to satisfy the desired array shape.");
      }
      opts = {};
      opts.mode = INDEX_MODE;
      opts.readonly = READONLY;
      if (arguments.length > 6) {
        err = validate(opts, options);
        if (err) {
          throw err;
        }
      }
      this._mode = opts.mode;
      if (opts.submode === void 0) {
        opts.submode = [this._mode];
      }
      this._submode = opts.submode;
      sh = copy(shape, ndims);
      st = copy(strides, ndims || 1);
      parent.call(this, dtype, buffer, sh, st, offset, order);
      this._flags.READONLY = opts.readonly;
      return this;
    }
    inherit(ndarray, parent);
    setReadOnly(ndarray, "name", "ndarray");
    setReadOnly(ndarray.prototype, "get", get);
    setReadOnly(ndarray.prototype, "iget", iget);
    setReadOnly(ndarray.prototype, "set", set);
    setReadOnly(ndarray.prototype, "iset", iset);
    module.exports = ndarray;
  }
});

// node_modules/@stdlib/ndarray/ctor/lib/index.js
var require_lib167 = __commonJS({
  "node_modules/@stdlib/ndarray/ctor/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main150();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/zeros/lib/main.js
var require_main151 = __commonJS({
  "node_modules/@stdlib/ndarray/zeros/lib/main.js"(exports, module) {
    "use strict";
    var isPlainObject = require_lib146();
    var hasOwnProp = require_lib12();
    var isArrayLike = require_lib147();
    var shape2strides = require_lib92();
    var strides2offset = require_lib94();
    var buffer = require_lib152();
    var numel = require_lib88();
    var ndarray = require_lib167();
    var defaults = require_lib160();
    var format = require_lib3();
    var DTYPE = defaults.get("dtypes.default");
    var ORDER = defaults.get("order");
    function zeros(shape) {
      var options;
      var dtype;
      var order;
      var ndims;
      var opts;
      var buf;
      var len;
      var st;
      var sh;
      opts = {};
      if (arguments.length > 1) {
        options = arguments[1];
        if (!isPlainObject(options)) {
          throw new TypeError(format("invalid argument. Options argument must be an object. Value: `%s`.", options));
        }
        if (hasOwnProp(options, "dtype")) {
          dtype = options.dtype;
        } else {
          dtype = DTYPE;
        }
        if (hasOwnProp(options, "order")) {
          order = options.order;
        } else {
          order = ORDER;
        }
        if (hasOwnProp(options, "mode")) {
          opts.mode = options.mode;
        }
        if (hasOwnProp(options, "submode")) {
          opts.submode = options.submode;
        }
        if (hasOwnProp(options, "readonly")) {
          opts.readonly = options.readonly;
        }
      } else {
        dtype = DTYPE;
        order = ORDER;
      }
      if (typeof shape === "number") {
        sh = [shape];
      } else if (isArrayLike(shape)) {
        sh = shape;
      } else {
        throw new TypeError(format("invalid argument. First argument must be either a nonnegative integer or an array of nonnegative integers. Value: `%s`.", shape));
      }
      ndims = sh.length;
      if (ndims > 0) {
        len = numel(sh);
        if (len !== len || len < 0) {
          throw new TypeError(format("invalid argument. First argument must be either a nonnegative integer or an array of nonnegative integers. Value: `%s`.", shape));
        }
        st = shape2strides(sh, order);
      } else {
        len = 1;
        st = [0];
      }
      buf = buffer(dtype, len);
      if (buf === null) {
        throw new TypeError(format("invalid option. `%s` option must be a recognized data type. Option: `%s`.", "dtype", dtype));
      }
      return new ndarray(dtype, buf, sh, st, strides2offset(sh, st), order, opts);
    }
    module.exports = zeros;
  }
});

// node_modules/@stdlib/ndarray/zeros/lib/index.js
var require_lib168 = __commonJS({
  "node_modules/@stdlib/ndarray/zeros/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main151();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/vind2bind/lib/main.js
var require_main152 = __commonJS({
  "node_modules/@stdlib/ndarray/base/vind2bind/lib/main.js"(exports, module) {
    "use strict";
    var format = require_lib3();
    function vind2bind(shape, strides, offset, order, idx, mode) {
      var ndims;
      var len;
      var ind;
      var s;
      var i;
      ndims = shape.length;
      len = 1;
      for (i = 0; i < ndims; i++) {
        len *= shape[i];
      }
      if (mode === "clamp") {
        if (idx < 0) {
          idx = 0;
        } else if (idx >= len) {
          idx = len - 1;
        }
      } else if (mode === "wrap") {
        if (idx < 0) {
          idx += len;
          if (idx < 0) {
            idx %= len;
            if (idx !== 0) {
              idx += len;
            }
          }
        } else if (idx >= len) {
          idx -= len;
          if (idx >= len) {
            idx %= len;
          }
        }
      } else {
        if (mode === "normalize" && idx < 0) {
          idx += len;
        }
        if (idx < 0 || idx >= len) {
          throw new RangeError(format("invalid argument. Linear index must not exceed array dimensions. Number of array elements: `%u`. Value: `%d`.", len, idx));
        }
      }
      ind = offset;
      if (order === "column-major") {
        for (i = 0; i < ndims; i++) {
          s = idx % shape[i];
          idx -= s;
          idx /= shape[i];
          ind += s * strides[i];
        }
        return ind;
      }
      for (i = ndims - 1; i >= 0; i--) {
        s = idx % shape[i];
        idx -= s;
        idx /= shape[i];
        ind += s * strides[i];
      }
      return ind;
    }
    module.exports = vind2bind;
  }
});

// node_modules/@stdlib/ndarray/base/vind2bind/lib/index.js
var require_lib169 = __commonJS({
  "node_modules/@stdlib/ndarray/base/vind2bind/lib/index.js"(exports, module) {
    "use strict";
    var vind2bind = require_main152();
    module.exports = vind2bind;
  }
});

// node_modules/@stdlib/utils/map-right/lib/ndarray.js
var require_ndarray = __commonJS({
  "node_modules/@stdlib/utils/map-right/lib/ndarray.js"(exports, module) {
    "use strict";
    var vind2bind = require_lib169();
    var MODE = "throw";
    function mapRight2(x, y, fcn, thisArg) {
      var xbuf;
      var ybuf;
      var ordx;
      var ordy;
      var len;
      var get;
      var set;
      var ref;
      var shx;
      var shy;
      var sx;
      var sy;
      var ox;
      var oy;
      var ix;
      var iy;
      var i;
      len = x.length;
      shx = x.shape;
      shy = y.shape;
      xbuf = x.data;
      ybuf = y.data;
      sx = x.strides;
      sy = y.strides;
      ox = x.offset;
      oy = y.offset;
      ordx = x.order;
      ordy = y.order;
      get = x.accessors[0];
      set = y.accessors[1];
      ref = x.ref;
      if (shx.length === 0) {
        set(ybuf, oy, fcn.call(thisArg, get(xbuf, ox), 0, ref));
        return;
      }
      for (i = len - 1; i >= 0; i--) {
        ix = vind2bind(shx, sx, ox, ordx, i, MODE);
        iy = vind2bind(shy, sy, oy, ordy, i, MODE);
        set(ybuf, iy, fcn.call(thisArg, get(xbuf, ix), i, ref));
      }
    }
    module.exports = mapRight2;
  }
});

// node_modules/@stdlib/utils/map-right/lib/array.js
var require_array = __commonJS({
  "node_modules/@stdlib/utils/map-right/lib/array.js"(exports, module) {
    "use strict";
    function mapRight2(x, y, fcn, thisArg) {
      var xbuf;
      var ybuf;
      var get;
      var set;
      var i;
      xbuf = x.data;
      ybuf = y.data;
      get = x.accessors[0];
      set = y.accessors[1];
      for (i = xbuf.length - 1; i >= 0; i--) {
        set(ybuf, i, fcn.call(thisArg, get(xbuf, i), i, xbuf));
      }
    }
    module.exports = mapRight2;
  }
});

// node_modules/@stdlib/utils/map-right/lib/main.js
var require_main153 = __commonJS({
  "node_modules/@stdlib/utils/map-right/lib/main.js"(exports, module) {
    "use strict";
    var isArrayLikeObject = require_lib9();
    var isndarrayLike = require_lib80();
    var isFunction = require_lib35();
    var zeros = require_lib82();
    var ndarraylike2object = require_lib98();
    var arraylike2object = require_lib143();
    var ndzeros = require_lib168();
    var format = require_lib3();
    var ndarrayFcn = require_ndarray();
    var arrayFcn = require_array();
    function mapRight2(arr, fcn, thisArg) {
      var out;
      if (!isFunction(fcn)) {
        throw new TypeError(format("invalid argument. Second argument must be a function. Value: `%s`.", fcn));
      }
      if (isndarrayLike(arr)) {
        arr = ndarraylike2object(arr);
        out = ndzeros(arr.shape, {
          "dtype": "generic",
          "order": arr.order
        });
        ndarrayFcn(arr, ndarraylike2object(out), fcn, thisArg);
        return out;
      }
      if (isArrayLikeObject(arr)) {
        out = zeros(arr.length);
        arrayFcn(arraylike2object(arr), arraylike2object(out), fcn, thisArg);
        return out;
      }
      throw new TypeError(format("invalid argument. First argument must be an array-like object or an ndarray. Value: `%s`.", arr));
    }
    module.exports = mapRight2;
  }
});

// node_modules/@stdlib/ndarray/base/broadcast-array/lib/main.js
var require_main154 = __commonJS({
  "node_modules/@stdlib/ndarray/base/broadcast-array/lib/main.js"(exports, module) {
    "use strict";
    var copy = require_lib90();
    var ndarray = require_lib79();
    var getShape = require_lib91();
    var getStrides = require_lib93();
    var getOffset = require_lib95();
    var getOrder = require_lib96();
    var getDType = require_lib89();
    var getData = require_lib97();
    var format = require_lib3();
    function broadcastArray(arr, shape) {
      var strides;
      var dim;
      var sh;
      var st;
      var N;
      var M;
      var d;
      var i;
      var j;
      N = shape.length;
      sh = getShape(arr, false);
      M = sh.length;
      if (N < M) {
        throw new Error("invalid argument. Cannot broadcast an array to a shape having fewer dimensions. Arrays can only be broadcasted to shapes having the same or more dimensions.");
      }
      strides = [];
      for (i = 0; i < N; i++) {
        strides.push(0);
      }
      st = getStrides(arr, false);
      for (i = N - 1; i >= 0; i--) {
        j = M - N + i;
        if (j < 0) {
          continue;
        }
        d = sh[j];
        dim = shape[i];
        if (dim !== 0 && dim < d) {
          throw new Error(format("invalid argument. Input array cannot be broadcast to the specified shape, as the specified shape has a dimension whose size is less than the size of the corresponding dimension in the input array. Array shape: (%s). Desired shape: (%s). Dimension: %u.", copy(sh).join(", "), copy(shape).join(", "), i));
        }
        if (d === dim) {
          strides[i] = st[j];
        } else if (d === 1) {
          strides[i] = 0;
        } else {
          throw new Error(format("invalid argument. Input array and the specified shape are broadcast incompatible. Array shape: (%s). Desired shape: (%s). Dimension: %u.", copy(sh).join(", "), copy(shape).join(", "), i));
        }
      }
      return ndarray(getDType(arr), getData(arr), copy(shape), strides, getOffset(arr), getOrder(arr));
    }
    module.exports = broadcastArray;
  }
});

// node_modules/@stdlib/ndarray/base/broadcast-array/lib/index.js
var require_lib170 = __commonJS({
  "node_modules/@stdlib/ndarray/base/broadcast-array/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main154();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/maybe-broadcast-array/lib/main.js
var require_main155 = __commonJS({
  "node_modules/@stdlib/ndarray/base/maybe-broadcast-array/lib/main.js"(exports, module) {
    "use strict";
    var broadcast = require_lib170();
    var getShape = require_lib91();
    function maybeBroadcastArray(arr, shape) {
      var sh;
      var N;
      var i;
      N = shape.length;
      sh = getShape(arr, false);
      if (sh.length === N) {
        for (i = 0; i < N; i++) {
          if (sh[i] !== shape[i]) {
            return broadcast(arr, shape);
          }
        }
        return arr;
      }
      return broadcast(arr, shape);
    }
    module.exports = maybeBroadcastArray;
  }
});

// node_modules/@stdlib/ndarray/base/maybe-broadcast-array/lib/index.js
var require_lib171 = __commonJS({
  "node_modules/@stdlib/ndarray/base/maybe-broadcast-array/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main155();
    module.exports = main;
  }
});

// node_modules/@stdlib/object/assign/lib/has_object_assign.js
var require_has_object_assign = __commonJS({
  "node_modules/@stdlib/object/assign/lib/has_object_assign.js"(exports, module) {
    "use strict";
    var isFunction = require_lib35();
    var bool = isFunction(Object.assign);
    module.exports = bool;
  }
});

// node_modules/@stdlib/object/assign/lib/builtin.js
var require_builtin3 = __commonJS({
  "node_modules/@stdlib/object/assign/lib/builtin.js"(exports, module) {
    "use strict";
    var assign = Object.assign;
    module.exports = assign;
  }
});

// node_modules/@stdlib/utils/property-symbols/lib/has_builtin.js
var require_has_builtin2 = __commonJS({
  "node_modules/@stdlib/utils/property-symbols/lib/has_builtin.js"(exports, module) {
    "use strict";
    var bool = typeof Object.getOwnPropertySymbols !== "undefined";
    module.exports = bool;
  }
});

// node_modules/@stdlib/utils/property-symbols/lib/builtin.js
var require_builtin4 = __commonJS({
  "node_modules/@stdlib/utils/property-symbols/lib/builtin.js"(exports, module) {
    "use strict";
    var Object2 = require_lib144();
    var propertySymbols = Object2.getOwnPropertySymbols;
    function getOwnPropertySymbols(value) {
      return propertySymbols(Object2(value));
    }
    module.exports = getOwnPropertySymbols;
  }
});

// node_modules/@stdlib/utils/property-symbols/lib/polyfill.js
var require_polyfill22 = __commonJS({
  "node_modules/@stdlib/utils/property-symbols/lib/polyfill.js"(exports, module) {
    "use strict";
    function getOwnPropertySymbols() {
      return [];
    }
    module.exports = getOwnPropertySymbols;
  }
});

// node_modules/@stdlib/utils/property-symbols/lib/index.js
var require_lib172 = __commonJS({
  "node_modules/@stdlib/utils/property-symbols/lib/index.js"(exports, module) {
    "use strict";
    var HAS_BUILTIN = require_has_builtin2();
    var builtin = require_builtin4();
    var polyfill = require_polyfill22();
    var main;
    if (HAS_BUILTIN) {
      main = builtin;
    } else {
      main = polyfill;
    }
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/enumerable-properties/lib/main.js
var require_main156 = __commonJS({
  "node_modules/@stdlib/utils/enumerable-properties/lib/main.js"(exports, module) {
    "use strict";
    var keys = require_lib73();
    var propertySymbols = require_lib172();
    var isEnumerable = require_lib66();
    function enumerableProperties(value) {
      var out;
      var tmp;
      var i;
      out = keys(value);
      tmp = propertySymbols(value);
      for (i = 0; i < tmp.length; i++) {
        if (isEnumerable(value, tmp[i])) {
          out.push(tmp[i]);
        }
      }
      return out;
    }
    module.exports = enumerableProperties;
  }
});

// node_modules/@stdlib/utils/enumerable-properties/lib/index.js
var require_lib173 = __commonJS({
  "node_modules/@stdlib/utils/enumerable-properties/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main156();
    module.exports = main;
  }
});

// node_modules/@stdlib/object/assign/lib/polyfill.js
var require_polyfill23 = __commonJS({
  "node_modules/@stdlib/object/assign/lib/polyfill.js"(exports, module) {
    "use strict";
    var enumerableProperties = require_lib173();
    var Object2 = require_lib144();
    var format = require_lib3();
    function assign(target) {
      var source;
      var keys;
      var key;
      var len;
      var to;
      var i;
      var j;
      if (target === void 0 || target === null) {
        throw new TypeError(format("invalid argument. First argument must be a non-null object. Value: `%s`.", target));
      }
      to = Object2(target);
      for (i = 1; i < arguments.length; i++) {
        source = arguments[i];
        if (source === void 0 || source === null) {
          continue;
        }
        keys = enumerableProperties(Object2(source));
        len = keys.length;
        for (j = 0; j < len; j++) {
          key = keys[j];
          to[key] = source[key];
        }
      }
      return to;
    }
    module.exports = assign;
  }
});

// node_modules/@stdlib/object/assign/lib/index.js
var require_lib174 = __commonJS({
  "node_modules/@stdlib/object/assign/lib/index.js"(exports, module) {
    "use strict";
    var hasObjectAssign = require_has_object_assign();
    var main = require_builtin3();
    var polyfill = require_polyfill23();
    var assign;
    if (hasObjectAssign) {
      assign = main;
    } else {
      assign = polyfill;
    }
    module.exports = assign;
  }
});

// node_modules/@stdlib/ndarray/base/flags/lib/main.js
var require_main157 = __commonJS({
  "node_modules/@stdlib/ndarray/base/flags/lib/main.js"(exports, module) {
    "use strict";
    var assign = require_lib174();
    function flags(x, copy) {
      var f = x.flags;
      if (typeof f !== "object" || f === null) {
        return {};
      }
      if (copy) {
        return assign({}, f);
      }
      return f;
    }
    module.exports = flags;
  }
});

// node_modules/@stdlib/ndarray/base/flags/lib/index.js
var require_lib175 = __commonJS({
  "node_modules/@stdlib/ndarray/base/flags/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main157();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/flag/lib/main.js
var require_main158 = __commonJS({
  "node_modules/@stdlib/ndarray/base/flag/lib/main.js"(exports, module) {
    "use strict";
    var flags = require_lib175();
    function flag(x, name) {
      return flags(x, false)[name];
    }
    module.exports = flag;
  }
});

// node_modules/@stdlib/ndarray/base/flag/lib/index.js
var require_lib176 = __commonJS({
  "node_modules/@stdlib/ndarray/base/flag/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main158();
    module.exports = main;
  }
});

// node_modules/@stdlib/ndarray/base/assert/is-read-only/lib/main.js
var require_main159 = __commonJS({
  "node_modules/@stdlib/ndarray/base/assert/is-read-only/lib/main.js"(exports, module) {
    "use strict";
    var flag = require_lib176();
    function isReadOnly(arr) {
      return flag(arr, "READONLY") === true;
    }
    module.exports = isReadOnly;
  }
});

// node_modules/@stdlib/ndarray/base/assert/is-read-only/lib/index.js
var require_lib177 = __commonJS({
  "node_modules/@stdlib/ndarray/base/assert/is-read-only/lib/index.js"(exports, module) {
    "use strict";
    var main = require_main159();
    module.exports = main;
  }
});

// node_modules/@stdlib/utils/map-right/lib/assign.js
var require_assign5 = __commonJS({
  "node_modules/@stdlib/utils/map-right/lib/assign.js"(exports, module) {
    "use strict";
    var isArrayLikeObject = require_lib9();
    var isndarrayLike = require_lib80();
    var isFunction = require_lib35();
    var ndarraylike2object = require_lib98();
    var arraylike2object = require_lib143();
    var broadcast = require_lib171();
    var isReadOnly = require_lib177();
    var format = require_lib3();
    var ndarrayFcn = require_ndarray();
    var arrayFcn = require_array();
    function mapRight2(arr, out, fcn, thisArg) {
      var tmp;
      var sh;
      if (!isFunction(fcn)) {
        throw new TypeError(format("invalid argument. Third argument must be a function. Value: `%s`.", fcn));
      }
      if (isndarrayLike(arr)) {
        if (!isndarrayLike(out)) {
          throw new TypeError(format("invalid argument. If the input array is an ndarray, the output array must also be an ndarray. Value: `%s`.", out));
        }
        if (isReadOnly(out)) {
          throw new Error("invalid argument. The output ndarray must be writable. Cannot write to a read-only ndarray.");
        }
        out = ndarraylike2object(out);
        sh = out.shape;
        tmp = ndarraylike2object(broadcast(arr, sh));
        tmp.ref = arr;
        arr = tmp;
        ndarrayFcn(arr, out, fcn, thisArg);
        return out.ref;
      }
      if (isArrayLikeObject(arr)) {
        if (!isArrayLikeObject(out) || isndarrayLike(out)) {
          throw new TypeError(format("invalid argument. If the input array is an array-like object, the output array must also be an array-like object. Value: `%s`.", out));
        }
        if (arr.length !== out.length) {
          throw new RangeError("invalid arguments. Input and output arrays must have the same length.");
        }
        arrayFcn(arraylike2object(arr), arraylike2object(out), fcn, thisArg);
        return out;
      }
      throw new TypeError(format("invalid argument. First argument must be an array-like object or an ndarray. Value: `%s`.", arr));
    }
    module.exports = mapRight2;
  }
});

// node_modules/@stdlib/utils/map-right/lib/index.js
var require_lib178 = __commonJS({
  "node_modules/@stdlib/utils/map-right/lib/index.js"(exports, module) {
    "use strict";
    var setReadOnly = require_lib5();
    var main = require_main153();
    var assign = require_assign5();
    setReadOnly(main, "assign", assign);
    module.exports = main;
  }
});

// node_modules/jszip/dist/jszip.min.js
var require_jszip_min = __commonJS({
  "node_modules/jszip/dist/jszip.min.js"(exports, module) {
    "use strict";
    !(function(e) {
      if ("object" == typeof exports && "undefined" != typeof module) module.exports = e();
      else if ("function" == typeof define && define.amd) define([], e);
      else {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : this).JSZip = e();
      }
    })(function() {
      return (function s(a, o, h) {
        function u(r, e2) {
          if (!o[r]) {
            if (!a[r]) {
              var t = "function" == typeof __require && __require;
              if (!e2 && t) return t(r, true);
              if (l) return l(r, true);
              var n = new Error("Cannot find module '" + r + "'");
              throw n.code = "MODULE_NOT_FOUND", n;
            }
            var i = o[r] = { exports: {} };
            a[r][0].call(i.exports, function(e3) {
              var t2 = a[r][1][e3];
              return u(t2 || e3);
            }, i, i.exports, s, a, o, h);
          }
          return o[r].exports;
        }
        for (var l = "function" == typeof __require && __require, e = 0; e < h.length; e++) u(h[e]);
        return u;
      })({ 1: [function(e, t, r) {
        "use strict";
        var d = e("./utils"), c = e("./support"), p = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        r.encode = function(e2) {
          for (var t2, r2, n, i, s, a, o, h = [], u = 0, l = e2.length, f = l, c2 = "string" !== d.getTypeOf(e2); u < e2.length; ) f = l - u, n = c2 ? (t2 = e2[u++], r2 = u < l ? e2[u++] : 0, u < l ? e2[u++] : 0) : (t2 = e2.charCodeAt(u++), r2 = u < l ? e2.charCodeAt(u++) : 0, u < l ? e2.charCodeAt(u++) : 0), i = t2 >> 2, s = (3 & t2) << 4 | r2 >> 4, a = 1 < f ? (15 & r2) << 2 | n >> 6 : 64, o = 2 < f ? 63 & n : 64, h.push(p.charAt(i) + p.charAt(s) + p.charAt(a) + p.charAt(o));
          return h.join("");
        }, r.decode = function(e2) {
          var t2, r2, n, i, s, a, o = 0, h = 0, u = "data:";
          if (e2.substr(0, u.length) === u) throw new Error("Invalid base64 input, it looks like a data url.");
          var l, f = 3 * (e2 = e2.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
          if (e2.charAt(e2.length - 1) === p.charAt(64) && f--, e2.charAt(e2.length - 2) === p.charAt(64) && f--, f % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
          for (l = c.uint8array ? new Uint8Array(0 | f) : new Array(0 | f); o < e2.length; ) t2 = p.indexOf(e2.charAt(o++)) << 2 | (i = p.indexOf(e2.charAt(o++))) >> 4, r2 = (15 & i) << 4 | (s = p.indexOf(e2.charAt(o++))) >> 2, n = (3 & s) << 6 | (a = p.indexOf(e2.charAt(o++))), l[h++] = t2, 64 !== s && (l[h++] = r2), 64 !== a && (l[h++] = n);
          return l;
        };
      }, { "./support": 30, "./utils": 32 }], 2: [function(e, t, r) {
        "use strict";
        var n = e("./external"), i = e("./stream/DataWorker"), s = e("./stream/Crc32Probe"), a = e("./stream/DataLengthProbe");
        function o(e2, t2, r2, n2, i2) {
          this.compressedSize = e2, this.uncompressedSize = t2, this.crc32 = r2, this.compression = n2, this.compressedContent = i2;
        }
        o.prototype = { getContentWorker: function() {
          var e2 = new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")), t2 = this;
          return e2.on("end", function() {
            if (this.streamInfo.data_length !== t2.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
          }), e2;
        }, getCompressedWorker: function() {
          return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
        } }, o.createWorkerFrom = function(e2, t2, r2) {
          return e2.pipe(new s()).pipe(new a("uncompressedSize")).pipe(t2.compressWorker(r2)).pipe(new a("compressedSize")).withStreamInfo("compression", t2);
        }, t.exports = o;
      }, { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 }], 3: [function(e, t, r) {
        "use strict";
        var n = e("./stream/GenericWorker");
        r.STORE = { magic: "\0\0", compressWorker: function() {
          return new n("STORE compression");
        }, uncompressWorker: function() {
          return new n("STORE decompression");
        } }, r.DEFLATE = e("./flate");
      }, { "./flate": 7, "./stream/GenericWorker": 28 }], 4: [function(e, t, r) {
        "use strict";
        var n = e("./utils");
        var o = (function() {
          for (var e2, t2 = [], r2 = 0; r2 < 256; r2++) {
            e2 = r2;
            for (var n2 = 0; n2 < 8; n2++) e2 = 1 & e2 ? 3988292384 ^ e2 >>> 1 : e2 >>> 1;
            t2[r2] = e2;
          }
          return t2;
        })();
        t.exports = function(e2, t2) {
          return void 0 !== e2 && e2.length ? "string" !== n.getTypeOf(e2) ? (function(e3, t3, r2, n2) {
            var i = o, s = n2 + r2;
            e3 ^= -1;
            for (var a = n2; a < s; a++) e3 = e3 >>> 8 ^ i[255 & (e3 ^ t3[a])];
            return -1 ^ e3;
          })(0 | t2, e2, e2.length, 0) : (function(e3, t3, r2, n2) {
            var i = o, s = n2 + r2;
            e3 ^= -1;
            for (var a = n2; a < s; a++) e3 = e3 >>> 8 ^ i[255 & (e3 ^ t3.charCodeAt(a))];
            return -1 ^ e3;
          })(0 | t2, e2, e2.length, 0) : 0;
        };
      }, { "./utils": 32 }], 5: [function(e, t, r) {
        "use strict";
        r.base64 = false, r.binary = false, r.dir = false, r.createFolders = true, r.date = null, r.compression = null, r.compressionOptions = null, r.comment = null, r.unixPermissions = null, r.dosPermissions = null;
      }, {}], 6: [function(e, t, r) {
        "use strict";
        var n = null;
        n = "undefined" != typeof Promise ? Promise : e("lie"), t.exports = { Promise: n };
      }, { lie: 37 }], 7: [function(e, t, r) {
        "use strict";
        var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Uint32Array, i = e("pako"), s = e("./utils"), a = e("./stream/GenericWorker"), o = n ? "uint8array" : "array";
        function h(e2, t2) {
          a.call(this, "FlateWorker/" + e2), this._pako = null, this._pakoAction = e2, this._pakoOptions = t2, this.meta = {};
        }
        r.magic = "\b\0", s.inherits(h, a), h.prototype.processChunk = function(e2) {
          this.meta = e2.meta, null === this._pako && this._createPako(), this._pako.push(s.transformTo(o, e2.data), false);
        }, h.prototype.flush = function() {
          a.prototype.flush.call(this), null === this._pako && this._createPako(), this._pako.push([], true);
        }, h.prototype.cleanUp = function() {
          a.prototype.cleanUp.call(this), this._pako = null;
        }, h.prototype._createPako = function() {
          this._pako = new i[this._pakoAction]({ raw: true, level: this._pakoOptions.level || -1 });
          var t2 = this;
          this._pako.onData = function(e2) {
            t2.push({ data: e2, meta: t2.meta });
          };
        }, r.compressWorker = function(e2) {
          return new h("Deflate", e2);
        }, r.uncompressWorker = function() {
          return new h("Inflate", {});
        };
      }, { "./stream/GenericWorker": 28, "./utils": 32, pako: 38 }], 8: [function(e, t, r) {
        "use strict";
        function A(e2, t2) {
          var r2, n2 = "";
          for (r2 = 0; r2 < t2; r2++) n2 += String.fromCharCode(255 & e2), e2 >>>= 8;
          return n2;
        }
        function n(e2, t2, r2, n2, i2, s2) {
          var a, o, h = e2.file, u = e2.compression, l = s2 !== O.utf8encode, f = I.transformTo("string", s2(h.name)), c = I.transformTo("string", O.utf8encode(h.name)), d = h.comment, p = I.transformTo("string", s2(d)), m = I.transformTo("string", O.utf8encode(d)), _ = c.length !== h.name.length, g = m.length !== d.length, b = "", v = "", y = "", w = h.dir, k = h.date, x = { crc32: 0, compressedSize: 0, uncompressedSize: 0 };
          t2 && !r2 || (x.crc32 = e2.crc32, x.compressedSize = e2.compressedSize, x.uncompressedSize = e2.uncompressedSize);
          var S = 0;
          t2 && (S |= 8), l || !_ && !g || (S |= 2048);
          var z = 0, C = 0;
          w && (z |= 16), "UNIX" === i2 ? (C = 798, z |= (function(e3, t3) {
            var r3 = e3;
            return e3 || (r3 = t3 ? 16893 : 33204), (65535 & r3) << 16;
          })(h.unixPermissions, w)) : (C = 20, z |= (function(e3) {
            return 63 & (e3 || 0);
          })(h.dosPermissions)), a = k.getUTCHours(), a <<= 6, a |= k.getUTCMinutes(), a <<= 5, a |= k.getUTCSeconds() / 2, o = k.getUTCFullYear() - 1980, o <<= 4, o |= k.getUTCMonth() + 1, o <<= 5, o |= k.getUTCDate(), _ && (v = A(1, 1) + A(B(f), 4) + c, b += "up" + A(v.length, 2) + v), g && (y = A(1, 1) + A(B(p), 4) + m, b += "uc" + A(y.length, 2) + y);
          var E = "";
          return E += "\n\0", E += A(S, 2), E += u.magic, E += A(a, 2), E += A(o, 2), E += A(x.crc32, 4), E += A(x.compressedSize, 4), E += A(x.uncompressedSize, 4), E += A(f.length, 2), E += A(b.length, 2), { fileRecord: R.LOCAL_FILE_HEADER + E + f + b, dirRecord: R.CENTRAL_FILE_HEADER + A(C, 2) + E + A(p.length, 2) + "\0\0\0\0" + A(z, 4) + A(n2, 4) + f + b + p };
        }
        var I = e("../utils"), i = e("../stream/GenericWorker"), O = e("../utf8"), B = e("../crc32"), R = e("../signature");
        function s(e2, t2, r2, n2) {
          i.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = t2, this.zipPlatform = r2, this.encodeFileName = n2, this.streamFiles = e2, this.accumulate = false, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
        }
        I.inherits(s, i), s.prototype.push = function(e2) {
          var t2 = e2.meta.percent || 0, r2 = this.entriesCount, n2 = this._sources.length;
          this.accumulate ? this.contentBuffer.push(e2) : (this.bytesWritten += e2.data.length, i.prototype.push.call(this, { data: e2.data, meta: { currentFile: this.currentFile, percent: r2 ? (t2 + 100 * (r2 - n2 - 1)) / r2 : 100 } }));
        }, s.prototype.openedSource = function(e2) {
          this.currentSourceOffset = this.bytesWritten, this.currentFile = e2.file.name;
          var t2 = this.streamFiles && !e2.file.dir;
          if (t2) {
            var r2 = n(e2, t2, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            this.push({ data: r2.fileRecord, meta: { percent: 0 } });
          } else this.accumulate = true;
        }, s.prototype.closedSource = function(e2) {
          this.accumulate = false;
          var t2 = this.streamFiles && !e2.file.dir, r2 = n(e2, t2, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
          if (this.dirRecords.push(r2.dirRecord), t2) this.push({ data: (function(e3) {
            return R.DATA_DESCRIPTOR + A(e3.crc32, 4) + A(e3.compressedSize, 4) + A(e3.uncompressedSize, 4);
          })(e2), meta: { percent: 100 } });
          else for (this.push({ data: r2.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
          this.currentFile = null;
        }, s.prototype.flush = function() {
          for (var e2 = this.bytesWritten, t2 = 0; t2 < this.dirRecords.length; t2++) this.push({ data: this.dirRecords[t2], meta: { percent: 100 } });
          var r2 = this.bytesWritten - e2, n2 = (function(e3, t3, r3, n3, i2) {
            var s2 = I.transformTo("string", i2(n3));
            return R.CENTRAL_DIRECTORY_END + "\0\0\0\0" + A(e3, 2) + A(e3, 2) + A(t3, 4) + A(r3, 4) + A(s2.length, 2) + s2;
          })(this.dirRecords.length, r2, e2, this.zipComment, this.encodeFileName);
          this.push({ data: n2, meta: { percent: 100 } });
        }, s.prototype.prepareNextSource = function() {
          this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
        }, s.prototype.registerPrevious = function(e2) {
          this._sources.push(e2);
          var t2 = this;
          return e2.on("data", function(e3) {
            t2.processChunk(e3);
          }), e2.on("end", function() {
            t2.closedSource(t2.previous.streamInfo), t2._sources.length ? t2.prepareNextSource() : t2.end();
          }), e2.on("error", function(e3) {
            t2.error(e3);
          }), this;
        }, s.prototype.resume = function() {
          return !!i.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), true) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), true));
        }, s.prototype.error = function(e2) {
          var t2 = this._sources;
          if (!i.prototype.error.call(this, e2)) return false;
          for (var r2 = 0; r2 < t2.length; r2++) try {
            t2[r2].error(e2);
          } catch (e3) {
          }
          return true;
        }, s.prototype.lock = function() {
          i.prototype.lock.call(this);
          for (var e2 = this._sources, t2 = 0; t2 < e2.length; t2++) e2[t2].lock();
        }, t.exports = s;
      }, { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 }], 9: [function(e, t, r) {
        "use strict";
        var u = e("../compressions"), n = e("./ZipFileWorker");
        r.generateWorker = function(e2, a, t2) {
          var o = new n(a.streamFiles, t2, a.platform, a.encodeFileName), h = 0;
          try {
            e2.forEach(function(e3, t3) {
              h++;
              var r2 = (function(e4, t4) {
                var r3 = e4 || t4, n3 = u[r3];
                if (!n3) throw new Error(r3 + " is not a valid compression method !");
                return n3;
              })(t3.options.compression, a.compression), n2 = t3.options.compressionOptions || a.compressionOptions || {}, i = t3.dir, s = t3.date;
              t3._compressWorker(r2, n2).withStreamInfo("file", { name: e3, dir: i, date: s, comment: t3.comment || "", unixPermissions: t3.unixPermissions, dosPermissions: t3.dosPermissions }).pipe(o);
            }), o.entriesCount = h;
          } catch (e3) {
            o.error(e3);
          }
          return o;
        };
      }, { "../compressions": 3, "./ZipFileWorker": 8 }], 10: [function(e, t, r) {
        "use strict";
        function n() {
          if (!(this instanceof n)) return new n();
          if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
          this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
            var e2 = new n();
            for (var t2 in this) "function" != typeof this[t2] && (e2[t2] = this[t2]);
            return e2;
          };
        }
        (n.prototype = e("./object")).loadAsync = e("./load"), n.support = e("./support"), n.defaults = e("./defaults"), n.version = "3.10.1", n.loadAsync = function(e2, t2) {
          return new n().loadAsync(e2, t2);
        }, n.external = e("./external"), t.exports = n;
      }, { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 }], 11: [function(e, t, r) {
        "use strict";
        var u = e("./utils"), i = e("./external"), n = e("./utf8"), s = e("./zipEntries"), a = e("./stream/Crc32Probe"), l = e("./nodejsUtils");
        function f(n2) {
          return new i.Promise(function(e2, t2) {
            var r2 = n2.decompressed.getContentWorker().pipe(new a());
            r2.on("error", function(e3) {
              t2(e3);
            }).on("end", function() {
              r2.streamInfo.crc32 !== n2.decompressed.crc32 ? t2(new Error("Corrupted zip : CRC32 mismatch")) : e2();
            }).resume();
          });
        }
        t.exports = function(e2, o) {
          var h = this;
          return o = u.extend(o || {}, { base64: false, checkCRC32: false, optimizedBinaryString: false, createFolders: false, decodeFileName: n.utf8decode }), l.isNode && l.isStream(e2) ? i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")) : u.prepareContent("the loaded zip file", e2, true, o.optimizedBinaryString, o.base64).then(function(e3) {
            var t2 = new s(o);
            return t2.load(e3), t2;
          }).then(function(e3) {
            var t2 = [i.Promise.resolve(e3)], r2 = e3.files;
            if (o.checkCRC32) for (var n2 = 0; n2 < r2.length; n2++) t2.push(f(r2[n2]));
            return i.Promise.all(t2);
          }).then(function(e3) {
            for (var t2 = e3.shift(), r2 = t2.files, n2 = 0; n2 < r2.length; n2++) {
              var i2 = r2[n2], s2 = i2.fileNameStr, a2 = u.resolve(i2.fileNameStr);
              h.file(a2, i2.decompressed, { binary: true, optimizedBinaryString: true, date: i2.date, dir: i2.dir, comment: i2.fileCommentStr.length ? i2.fileCommentStr : null, unixPermissions: i2.unixPermissions, dosPermissions: i2.dosPermissions, createFolders: o.createFolders }), i2.dir || (h.file(a2).unsafeOriginalName = s2);
            }
            return t2.zipComment.length && (h.comment = t2.zipComment), h;
          });
        };
      }, { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 }], 12: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("../stream/GenericWorker");
        function s(e2, t2) {
          i.call(this, "Nodejs stream input adapter for " + e2), this._upstreamEnded = false, this._bindStream(t2);
        }
        n.inherits(s, i), s.prototype._bindStream = function(e2) {
          var t2 = this;
          (this._stream = e2).pause(), e2.on("data", function(e3) {
            t2.push({ data: e3, meta: { percent: 0 } });
          }).on("error", function(e3) {
            t2.isPaused ? this.generatedError = e3 : t2.error(e3);
          }).on("end", function() {
            t2.isPaused ? t2._upstreamEnded = true : t2.end();
          });
        }, s.prototype.pause = function() {
          return !!i.prototype.pause.call(this) && (this._stream.pause(), true);
        }, s.prototype.resume = function() {
          return !!i.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), true);
        }, t.exports = s;
      }, { "../stream/GenericWorker": 28, "../utils": 32 }], 13: [function(e, t, r) {
        "use strict";
        var i = e("readable-stream").Readable;
        function n(e2, t2, r2) {
          i.call(this, t2), this._helper = e2;
          var n2 = this;
          e2.on("data", function(e3, t3) {
            n2.push(e3) || n2._helper.pause(), r2 && r2(t3);
          }).on("error", function(e3) {
            n2.emit("error", e3);
          }).on("end", function() {
            n2.push(null);
          });
        }
        e("../utils").inherits(n, i), n.prototype._read = function() {
          this._helper.resume();
        }, t.exports = n;
      }, { "../utils": 32, "readable-stream": 16 }], 14: [function(e, t, r) {
        "use strict";
        t.exports = { isNode: "undefined" != typeof Buffer, newBufferFrom: function(e2, t2) {
          if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(e2, t2);
          if ("number" == typeof e2) throw new Error('The "data" argument must not be a number');
          return new Buffer(e2, t2);
        }, allocBuffer: function(e2) {
          if (Buffer.alloc) return Buffer.alloc(e2);
          var t2 = new Buffer(e2);
          return t2.fill(0), t2;
        }, isBuffer: function(e2) {
          return Buffer.isBuffer(e2);
        }, isStream: function(e2) {
          return e2 && "function" == typeof e2.on && "function" == typeof e2.pause && "function" == typeof e2.resume;
        } };
      }, {}], 15: [function(e, t, r) {
        "use strict";
        function s(e2, t2, r2) {
          var n2, i2 = u.getTypeOf(t2), s2 = u.extend(r2 || {}, f);
          s2.date = s2.date || /* @__PURE__ */ new Date(), null !== s2.compression && (s2.compression = s2.compression.toUpperCase()), "string" == typeof s2.unixPermissions && (s2.unixPermissions = parseInt(s2.unixPermissions, 8)), s2.unixPermissions && 16384 & s2.unixPermissions && (s2.dir = true), s2.dosPermissions && 16 & s2.dosPermissions && (s2.dir = true), s2.dir && (e2 = g(e2)), s2.createFolders && (n2 = _(e2)) && b.call(this, n2, true);
          var a2 = "string" === i2 && false === s2.binary && false === s2.base64;
          r2 && void 0 !== r2.binary || (s2.binary = !a2), (t2 instanceof c && 0 === t2.uncompressedSize || s2.dir || !t2 || 0 === t2.length) && (s2.base64 = false, s2.binary = true, t2 = "", s2.compression = "STORE", i2 = "string");
          var o2 = null;
          o2 = t2 instanceof c || t2 instanceof l ? t2 : p.isNode && p.isStream(t2) ? new m(e2, t2) : u.prepareContent(e2, t2, s2.binary, s2.optimizedBinaryString, s2.base64);
          var h2 = new d(e2, o2, s2);
          this.files[e2] = h2;
        }
        var i = e("./utf8"), u = e("./utils"), l = e("./stream/GenericWorker"), a = e("./stream/StreamHelper"), f = e("./defaults"), c = e("./compressedObject"), d = e("./zipObject"), o = e("./generate"), p = e("./nodejsUtils"), m = e("./nodejs/NodejsStreamInputAdapter"), _ = function(e2) {
          "/" === e2.slice(-1) && (e2 = e2.substring(0, e2.length - 1));
          var t2 = e2.lastIndexOf("/");
          return 0 < t2 ? e2.substring(0, t2) : "";
        }, g = function(e2) {
          return "/" !== e2.slice(-1) && (e2 += "/"), e2;
        }, b = function(e2, t2) {
          return t2 = void 0 !== t2 ? t2 : f.createFolders, e2 = g(e2), this.files[e2] || s.call(this, e2, null, { dir: true, createFolders: t2 }), this.files[e2];
        };
        function h(e2) {
          return "[object RegExp]" === Object.prototype.toString.call(e2);
        }
        var n = { load: function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, forEach: function(e2) {
          var t2, r2, n2;
          for (t2 in this.files) n2 = this.files[t2], (r2 = t2.slice(this.root.length, t2.length)) && t2.slice(0, this.root.length) === this.root && e2(r2, n2);
        }, filter: function(r2) {
          var n2 = [];
          return this.forEach(function(e2, t2) {
            r2(e2, t2) && n2.push(t2);
          }), n2;
        }, file: function(e2, t2, r2) {
          if (1 !== arguments.length) return e2 = this.root + e2, s.call(this, e2, t2, r2), this;
          if (h(e2)) {
            var n2 = e2;
            return this.filter(function(e3, t3) {
              return !t3.dir && n2.test(e3);
            });
          }
          var i2 = this.files[this.root + e2];
          return i2 && !i2.dir ? i2 : null;
        }, folder: function(r2) {
          if (!r2) return this;
          if (h(r2)) return this.filter(function(e3, t3) {
            return t3.dir && r2.test(e3);
          });
          var e2 = this.root + r2, t2 = b.call(this, e2), n2 = this.clone();
          return n2.root = t2.name, n2;
        }, remove: function(r2) {
          r2 = this.root + r2;
          var e2 = this.files[r2];
          if (e2 || ("/" !== r2.slice(-1) && (r2 += "/"), e2 = this.files[r2]), e2 && !e2.dir) delete this.files[r2];
          else for (var t2 = this.filter(function(e3, t3) {
            return t3.name.slice(0, r2.length) === r2;
          }), n2 = 0; n2 < t2.length; n2++) delete this.files[t2[n2].name];
          return this;
        }, generate: function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, generateInternalStream: function(e2) {
          var t2, r2 = {};
          try {
            if ((r2 = u.extend(e2 || {}, { streamFiles: false, compression: "STORE", compressionOptions: null, type: "", platform: "DOS", comment: null, mimeType: "application/zip", encodeFileName: i.utf8encode })).type = r2.type.toLowerCase(), r2.compression = r2.compression.toUpperCase(), "binarystring" === r2.type && (r2.type = "string"), !r2.type) throw new Error("No output type specified.");
            u.checkSupport(r2.type), "darwin" !== r2.platform && "freebsd" !== r2.platform && "linux" !== r2.platform && "sunos" !== r2.platform || (r2.platform = "UNIX"), "win32" === r2.platform && (r2.platform = "DOS");
            var n2 = r2.comment || this.comment || "";
            t2 = o.generateWorker(this, r2, n2);
          } catch (e3) {
            (t2 = new l("error")).error(e3);
          }
          return new a(t2, r2.type || "string", r2.mimeType);
        }, generateAsync: function(e2, t2) {
          return this.generateInternalStream(e2).accumulate(t2);
        }, generateNodeStream: function(e2, t2) {
          return (e2 = e2 || {}).type || (e2.type = "nodebuffer"), this.generateInternalStream(e2).toNodejsStream(t2);
        } };
        t.exports = n;
      }, { "./compressedObject": 2, "./defaults": 5, "./generate": 9, "./nodejs/NodejsStreamInputAdapter": 12, "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31, "./utils": 32, "./zipObject": 35 }], 16: [function(e, t, r) {
        "use strict";
        t.exports = e("stream");
      }, { stream: void 0 }], 17: [function(e, t, r) {
        "use strict";
        var n = e("./DataReader");
        function i(e2) {
          n.call(this, e2);
          for (var t2 = 0; t2 < this.data.length; t2++) e2[t2] = 255 & e2[t2];
        }
        e("../utils").inherits(i, n), i.prototype.byteAt = function(e2) {
          return this.data[this.zero + e2];
        }, i.prototype.lastIndexOfSignature = function(e2) {
          for (var t2 = e2.charCodeAt(0), r2 = e2.charCodeAt(1), n2 = e2.charCodeAt(2), i2 = e2.charCodeAt(3), s = this.length - 4; 0 <= s; --s) if (this.data[s] === t2 && this.data[s + 1] === r2 && this.data[s + 2] === n2 && this.data[s + 3] === i2) return s - this.zero;
          return -1;
        }, i.prototype.readAndCheckSignature = function(e2) {
          var t2 = e2.charCodeAt(0), r2 = e2.charCodeAt(1), n2 = e2.charCodeAt(2), i2 = e2.charCodeAt(3), s = this.readData(4);
          return t2 === s[0] && r2 === s[1] && n2 === s[2] && i2 === s[3];
        }, i.prototype.readData = function(e2) {
          if (this.checkOffset(e2), 0 === e2) return [];
          var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./DataReader": 18 }], 18: [function(e, t, r) {
        "use strict";
        var n = e("../utils");
        function i(e2) {
          this.data = e2, this.length = e2.length, this.index = 0, this.zero = 0;
        }
        i.prototype = { checkOffset: function(e2) {
          this.checkIndex(this.index + e2);
        }, checkIndex: function(e2) {
          if (this.length < this.zero + e2 || e2 < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + e2 + "). Corrupted zip ?");
        }, setIndex: function(e2) {
          this.checkIndex(e2), this.index = e2;
        }, skip: function(e2) {
          this.setIndex(this.index + e2);
        }, byteAt: function() {
        }, readInt: function(e2) {
          var t2, r2 = 0;
          for (this.checkOffset(e2), t2 = this.index + e2 - 1; t2 >= this.index; t2--) r2 = (r2 << 8) + this.byteAt(t2);
          return this.index += e2, r2;
        }, readString: function(e2) {
          return n.transformTo("string", this.readData(e2));
        }, readData: function() {
        }, lastIndexOfSignature: function() {
        }, readAndCheckSignature: function() {
        }, readDate: function() {
          var e2 = this.readInt(4);
          return new Date(Date.UTC(1980 + (e2 >> 25 & 127), (e2 >> 21 & 15) - 1, e2 >> 16 & 31, e2 >> 11 & 31, e2 >> 5 & 63, (31 & e2) << 1));
        } }, t.exports = i;
      }, { "../utils": 32 }], 19: [function(e, t, r) {
        "use strict";
        var n = e("./Uint8ArrayReader");
        function i(e2) {
          n.call(this, e2);
        }
        e("../utils").inherits(i, n), i.prototype.readData = function(e2) {
          this.checkOffset(e2);
          var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./Uint8ArrayReader": 21 }], 20: [function(e, t, r) {
        "use strict";
        var n = e("./DataReader");
        function i(e2) {
          n.call(this, e2);
        }
        e("../utils").inherits(i, n), i.prototype.byteAt = function(e2) {
          return this.data.charCodeAt(this.zero + e2);
        }, i.prototype.lastIndexOfSignature = function(e2) {
          return this.data.lastIndexOf(e2) - this.zero;
        }, i.prototype.readAndCheckSignature = function(e2) {
          return e2 === this.readData(4);
        }, i.prototype.readData = function(e2) {
          this.checkOffset(e2);
          var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./DataReader": 18 }], 21: [function(e, t, r) {
        "use strict";
        var n = e("./ArrayReader");
        function i(e2) {
          n.call(this, e2);
        }
        e("../utils").inherits(i, n), i.prototype.readData = function(e2) {
          if (this.checkOffset(e2), 0 === e2) return new Uint8Array(0);
          var t2 = this.data.subarray(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./ArrayReader": 17 }], 22: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("../support"), s = e("./ArrayReader"), a = e("./StringReader"), o = e("./NodeBufferReader"), h = e("./Uint8ArrayReader");
        t.exports = function(e2) {
          var t2 = n.getTypeOf(e2);
          return n.checkSupport(t2), "string" !== t2 || i.uint8array ? "nodebuffer" === t2 ? new o(e2) : i.uint8array ? new h(n.transformTo("uint8array", e2)) : new s(n.transformTo("array", e2)) : new a(e2);
        };
      }, { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 }], 23: [function(e, t, r) {
        "use strict";
        r.LOCAL_FILE_HEADER = "PK", r.CENTRAL_FILE_HEADER = "PK", r.CENTRAL_DIRECTORY_END = "PK", r.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", r.ZIP64_CENTRAL_DIRECTORY_END = "PK", r.DATA_DESCRIPTOR = "PK\x07\b";
      }, {}], 24: [function(e, t, r) {
        "use strict";
        var n = e("./GenericWorker"), i = e("../utils");
        function s(e2) {
          n.call(this, "ConvertWorker to " + e2), this.destType = e2;
        }
        i.inherits(s, n), s.prototype.processChunk = function(e2) {
          this.push({ data: i.transformTo(this.destType, e2.data), meta: e2.meta });
        }, t.exports = s;
      }, { "../utils": 32, "./GenericWorker": 28 }], 25: [function(e, t, r) {
        "use strict";
        var n = e("./GenericWorker"), i = e("../crc32");
        function s() {
          n.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
        }
        e("../utils").inherits(s, n), s.prototype.processChunk = function(e2) {
          this.streamInfo.crc32 = i(e2.data, this.streamInfo.crc32 || 0), this.push(e2);
        }, t.exports = s;
      }, { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 }], 26: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("./GenericWorker");
        function s(e2) {
          i.call(this, "DataLengthProbe for " + e2), this.propName = e2, this.withStreamInfo(e2, 0);
        }
        n.inherits(s, i), s.prototype.processChunk = function(e2) {
          if (e2) {
            var t2 = this.streamInfo[this.propName] || 0;
            this.streamInfo[this.propName] = t2 + e2.data.length;
          }
          i.prototype.processChunk.call(this, e2);
        }, t.exports = s;
      }, { "../utils": 32, "./GenericWorker": 28 }], 27: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("./GenericWorker");
        function s(e2) {
          i.call(this, "DataWorker");
          var t2 = this;
          this.dataIsReady = false, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = false, e2.then(function(e3) {
            t2.dataIsReady = true, t2.data = e3, t2.max = e3 && e3.length || 0, t2.type = n.getTypeOf(e3), t2.isPaused || t2._tickAndRepeat();
          }, function(e3) {
            t2.error(e3);
          });
        }
        n.inherits(s, i), s.prototype.cleanUp = function() {
          i.prototype.cleanUp.call(this), this.data = null;
        }, s.prototype.resume = function() {
          return !!i.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = true, n.delay(this._tickAndRepeat, [], this)), true);
        }, s.prototype._tickAndRepeat = function() {
          this._tickScheduled = false, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (n.delay(this._tickAndRepeat, [], this), this._tickScheduled = true));
        }, s.prototype._tick = function() {
          if (this.isPaused || this.isFinished) return false;
          var e2 = null, t2 = Math.min(this.max, this.index + 16384);
          if (this.index >= this.max) return this.end();
          switch (this.type) {
            case "string":
              e2 = this.data.substring(this.index, t2);
              break;
            case "uint8array":
              e2 = this.data.subarray(this.index, t2);
              break;
            case "array":
            case "nodebuffer":
              e2 = this.data.slice(this.index, t2);
          }
          return this.index = t2, this.push({ data: e2, meta: { percent: this.max ? this.index / this.max * 100 : 0 } });
        }, t.exports = s;
      }, { "../utils": 32, "./GenericWorker": 28 }], 28: [function(e, t, r) {
        "use strict";
        function n(e2) {
          this.name = e2 || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = true, this.isFinished = false, this.isLocked = false, this._listeners = { data: [], end: [], error: [] }, this.previous = null;
        }
        n.prototype = { push: function(e2) {
          this.emit("data", e2);
        }, end: function() {
          if (this.isFinished) return false;
          this.flush();
          try {
            this.emit("end"), this.cleanUp(), this.isFinished = true;
          } catch (e2) {
            this.emit("error", e2);
          }
          return true;
        }, error: function(e2) {
          return !this.isFinished && (this.isPaused ? this.generatedError = e2 : (this.isFinished = true, this.emit("error", e2), this.previous && this.previous.error(e2), this.cleanUp()), true);
        }, on: function(e2, t2) {
          return this._listeners[e2].push(t2), this;
        }, cleanUp: function() {
          this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
        }, emit: function(e2, t2) {
          if (this._listeners[e2]) for (var r2 = 0; r2 < this._listeners[e2].length; r2++) this._listeners[e2][r2].call(this, t2);
        }, pipe: function(e2) {
          return e2.registerPrevious(this);
        }, registerPrevious: function(e2) {
          if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
          this.streamInfo = e2.streamInfo, this.mergeStreamInfo(), this.previous = e2;
          var t2 = this;
          return e2.on("data", function(e3) {
            t2.processChunk(e3);
          }), e2.on("end", function() {
            t2.end();
          }), e2.on("error", function(e3) {
            t2.error(e3);
          }), this;
        }, pause: function() {
          return !this.isPaused && !this.isFinished && (this.isPaused = true, this.previous && this.previous.pause(), true);
        }, resume: function() {
          if (!this.isPaused || this.isFinished) return false;
          var e2 = this.isPaused = false;
          return this.generatedError && (this.error(this.generatedError), e2 = true), this.previous && this.previous.resume(), !e2;
        }, flush: function() {
        }, processChunk: function(e2) {
          this.push(e2);
        }, withStreamInfo: function(e2, t2) {
          return this.extraStreamInfo[e2] = t2, this.mergeStreamInfo(), this;
        }, mergeStreamInfo: function() {
          for (var e2 in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, e2) && (this.streamInfo[e2] = this.extraStreamInfo[e2]);
        }, lock: function() {
          if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
          this.isLocked = true, this.previous && this.previous.lock();
        }, toString: function() {
          var e2 = "Worker " + this.name;
          return this.previous ? this.previous + " -> " + e2 : e2;
        } }, t.exports = n;
      }, {}], 29: [function(e, t, r) {
        "use strict";
        var h = e("../utils"), i = e("./ConvertWorker"), s = e("./GenericWorker"), u = e("../base64"), n = e("../support"), a = e("../external"), o = null;
        if (n.nodestream) try {
          o = e("../nodejs/NodejsStreamOutputAdapter");
        } catch (e2) {
        }
        function l(e2, o2) {
          return new a.Promise(function(t2, r2) {
            var n2 = [], i2 = e2._internalType, s2 = e2._outputType, a2 = e2._mimeType;
            e2.on("data", function(e3, t3) {
              n2.push(e3), o2 && o2(t3);
            }).on("error", function(e3) {
              n2 = [], r2(e3);
            }).on("end", function() {
              try {
                var e3 = (function(e4, t3, r3) {
                  switch (e4) {
                    case "blob":
                      return h.newBlob(h.transformTo("arraybuffer", t3), r3);
                    case "base64":
                      return u.encode(t3);
                    default:
                      return h.transformTo(e4, t3);
                  }
                })(s2, (function(e4, t3) {
                  var r3, n3 = 0, i3 = null, s3 = 0;
                  for (r3 = 0; r3 < t3.length; r3++) s3 += t3[r3].length;
                  switch (e4) {
                    case "string":
                      return t3.join("");
                    case "array":
                      return Array.prototype.concat.apply([], t3);
                    case "uint8array":
                      for (i3 = new Uint8Array(s3), r3 = 0; r3 < t3.length; r3++) i3.set(t3[r3], n3), n3 += t3[r3].length;
                      return i3;
                    case "nodebuffer":
                      return Buffer.concat(t3);
                    default:
                      throw new Error("concat : unsupported type '" + e4 + "'");
                  }
                })(i2, n2), a2);
                t2(e3);
              } catch (e4) {
                r2(e4);
              }
              n2 = [];
            }).resume();
          });
        }
        function f(e2, t2, r2) {
          var n2 = t2;
          switch (t2) {
            case "blob":
            case "arraybuffer":
              n2 = "uint8array";
              break;
            case "base64":
              n2 = "string";
          }
          try {
            this._internalType = n2, this._outputType = t2, this._mimeType = r2, h.checkSupport(n2), this._worker = e2.pipe(new i(n2)), e2.lock();
          } catch (e3) {
            this._worker = new s("error"), this._worker.error(e3);
          }
        }
        f.prototype = { accumulate: function(e2) {
          return l(this, e2);
        }, on: function(e2, t2) {
          var r2 = this;
          return "data" === e2 ? this._worker.on(e2, function(e3) {
            t2.call(r2, e3.data, e3.meta);
          }) : this._worker.on(e2, function() {
            h.delay(t2, arguments, r2);
          }), this;
        }, resume: function() {
          return h.delay(this._worker.resume, [], this._worker), this;
        }, pause: function() {
          return this._worker.pause(), this;
        }, toNodejsStream: function(e2) {
          if (h.checkSupport("nodestream"), "nodebuffer" !== this._outputType) throw new Error(this._outputType + " is not supported by this method");
          return new o(this, { objectMode: "nodebuffer" !== this._outputType }, e2);
        } }, t.exports = f;
      }, { "../base64": 1, "../external": 6, "../nodejs/NodejsStreamOutputAdapter": 13, "../support": 30, "../utils": 32, "./ConvertWorker": 24, "./GenericWorker": 28 }], 30: [function(e, t, r) {
        "use strict";
        if (r.base64 = true, r.array = true, r.string = true, r.arraybuffer = "undefined" != typeof ArrayBuffer && "undefined" != typeof Uint8Array, r.nodebuffer = "undefined" != typeof Buffer, r.uint8array = "undefined" != typeof Uint8Array, "undefined" == typeof ArrayBuffer) r.blob = false;
        else {
          var n = new ArrayBuffer(0);
          try {
            r.blob = 0 === new Blob([n], { type: "application/zip" }).size;
          } catch (e2) {
            try {
              var i = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              i.append(n), r.blob = 0 === i.getBlob("application/zip").size;
            } catch (e3) {
              r.blob = false;
            }
          }
        }
        try {
          r.nodestream = !!e("readable-stream").Readable;
        } catch (e2) {
          r.nodestream = false;
        }
      }, { "readable-stream": 16 }], 31: [function(e, t, s) {
        "use strict";
        for (var o = e("./utils"), h = e("./support"), r = e("./nodejsUtils"), n = e("./stream/GenericWorker"), u = new Array(256), i = 0; i < 256; i++) u[i] = 252 <= i ? 6 : 248 <= i ? 5 : 240 <= i ? 4 : 224 <= i ? 3 : 192 <= i ? 2 : 1;
        u[254] = u[254] = 1;
        function a() {
          n.call(this, "utf-8 decode"), this.leftOver = null;
        }
        function l() {
          n.call(this, "utf-8 encode");
        }
        s.utf8encode = function(e2) {
          return h.nodebuffer ? r.newBufferFrom(e2, "utf-8") : (function(e3) {
            var t2, r2, n2, i2, s2, a2 = e3.length, o2 = 0;
            for (i2 = 0; i2 < a2; i2++) 55296 == (64512 & (r2 = e3.charCodeAt(i2))) && i2 + 1 < a2 && 56320 == (64512 & (n2 = e3.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), o2 += r2 < 128 ? 1 : r2 < 2048 ? 2 : r2 < 65536 ? 3 : 4;
            for (t2 = h.uint8array ? new Uint8Array(o2) : new Array(o2), i2 = s2 = 0; s2 < o2; i2++) 55296 == (64512 & (r2 = e3.charCodeAt(i2))) && i2 + 1 < a2 && 56320 == (64512 & (n2 = e3.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), r2 < 128 ? t2[s2++] = r2 : (r2 < 2048 ? t2[s2++] = 192 | r2 >>> 6 : (r2 < 65536 ? t2[s2++] = 224 | r2 >>> 12 : (t2[s2++] = 240 | r2 >>> 18, t2[s2++] = 128 | r2 >>> 12 & 63), t2[s2++] = 128 | r2 >>> 6 & 63), t2[s2++] = 128 | 63 & r2);
            return t2;
          })(e2);
        }, s.utf8decode = function(e2) {
          return h.nodebuffer ? o.transformTo("nodebuffer", e2).toString("utf-8") : (function(e3) {
            var t2, r2, n2, i2, s2 = e3.length, a2 = new Array(2 * s2);
            for (t2 = r2 = 0; t2 < s2; ) if ((n2 = e3[t2++]) < 128) a2[r2++] = n2;
            else if (4 < (i2 = u[n2])) a2[r2++] = 65533, t2 += i2 - 1;
            else {
              for (n2 &= 2 === i2 ? 31 : 3 === i2 ? 15 : 7; 1 < i2 && t2 < s2; ) n2 = n2 << 6 | 63 & e3[t2++], i2--;
              1 < i2 ? a2[r2++] = 65533 : n2 < 65536 ? a2[r2++] = n2 : (n2 -= 65536, a2[r2++] = 55296 | n2 >> 10 & 1023, a2[r2++] = 56320 | 1023 & n2);
            }
            return a2.length !== r2 && (a2.subarray ? a2 = a2.subarray(0, r2) : a2.length = r2), o.applyFromCharCode(a2);
          })(e2 = o.transformTo(h.uint8array ? "uint8array" : "array", e2));
        }, o.inherits(a, n), a.prototype.processChunk = function(e2) {
          var t2 = o.transformTo(h.uint8array ? "uint8array" : "array", e2.data);
          if (this.leftOver && this.leftOver.length) {
            if (h.uint8array) {
              var r2 = t2;
              (t2 = new Uint8Array(r2.length + this.leftOver.length)).set(this.leftOver, 0), t2.set(r2, this.leftOver.length);
            } else t2 = this.leftOver.concat(t2);
            this.leftOver = null;
          }
          var n2 = (function(e3, t3) {
            var r3;
            for ((t3 = t3 || e3.length) > e3.length && (t3 = e3.length), r3 = t3 - 1; 0 <= r3 && 128 == (192 & e3[r3]); ) r3--;
            return r3 < 0 ? t3 : 0 === r3 ? t3 : r3 + u[e3[r3]] > t3 ? r3 : t3;
          })(t2), i2 = t2;
          n2 !== t2.length && (h.uint8array ? (i2 = t2.subarray(0, n2), this.leftOver = t2.subarray(n2, t2.length)) : (i2 = t2.slice(0, n2), this.leftOver = t2.slice(n2, t2.length))), this.push({ data: s.utf8decode(i2), meta: e2.meta });
        }, a.prototype.flush = function() {
          this.leftOver && this.leftOver.length && (this.push({ data: s.utf8decode(this.leftOver), meta: {} }), this.leftOver = null);
        }, s.Utf8DecodeWorker = a, o.inherits(l, n), l.prototype.processChunk = function(e2) {
          this.push({ data: s.utf8encode(e2.data), meta: e2.meta });
        }, s.Utf8EncodeWorker = l;
      }, { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 }], 32: [function(e, t, a) {
        "use strict";
        var o = e("./support"), h = e("./base64"), r = e("./nodejsUtils"), u = e("./external");
        function n(e2) {
          return e2;
        }
        function l(e2, t2) {
          for (var r2 = 0; r2 < e2.length; ++r2) t2[r2] = 255 & e2.charCodeAt(r2);
          return t2;
        }
        e("setimmediate"), a.newBlob = function(t2, r2) {
          a.checkSupport("blob");
          try {
            return new Blob([t2], { type: r2 });
          } catch (e2) {
            try {
              var n2 = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              return n2.append(t2), n2.getBlob(r2);
            } catch (e3) {
              throw new Error("Bug : can't construct the Blob.");
            }
          }
        };
        var i = { stringifyByChunk: function(e2, t2, r2) {
          var n2 = [], i2 = 0, s2 = e2.length;
          if (s2 <= r2) return String.fromCharCode.apply(null, e2);
          for (; i2 < s2; ) "array" === t2 || "nodebuffer" === t2 ? n2.push(String.fromCharCode.apply(null, e2.slice(i2, Math.min(i2 + r2, s2)))) : n2.push(String.fromCharCode.apply(null, e2.subarray(i2, Math.min(i2 + r2, s2)))), i2 += r2;
          return n2.join("");
        }, stringifyByChar: function(e2) {
          for (var t2 = "", r2 = 0; r2 < e2.length; r2++) t2 += String.fromCharCode(e2[r2]);
          return t2;
        }, applyCanBeUsed: { uint8array: (function() {
          try {
            return o.uint8array && 1 === String.fromCharCode.apply(null, new Uint8Array(1)).length;
          } catch (e2) {
            return false;
          }
        })(), nodebuffer: (function() {
          try {
            return o.nodebuffer && 1 === String.fromCharCode.apply(null, r.allocBuffer(1)).length;
          } catch (e2) {
            return false;
          }
        })() } };
        function s(e2) {
          var t2 = 65536, r2 = a.getTypeOf(e2), n2 = true;
          if ("uint8array" === r2 ? n2 = i.applyCanBeUsed.uint8array : "nodebuffer" === r2 && (n2 = i.applyCanBeUsed.nodebuffer), n2) for (; 1 < t2; ) try {
            return i.stringifyByChunk(e2, r2, t2);
          } catch (e3) {
            t2 = Math.floor(t2 / 2);
          }
          return i.stringifyByChar(e2);
        }
        function f(e2, t2) {
          for (var r2 = 0; r2 < e2.length; r2++) t2[r2] = e2[r2];
          return t2;
        }
        a.applyFromCharCode = s;
        var c = {};
        c.string = { string: n, array: function(e2) {
          return l(e2, new Array(e2.length));
        }, arraybuffer: function(e2) {
          return c.string.uint8array(e2).buffer;
        }, uint8array: function(e2) {
          return l(e2, new Uint8Array(e2.length));
        }, nodebuffer: function(e2) {
          return l(e2, r.allocBuffer(e2.length));
        } }, c.array = { string: s, array: n, arraybuffer: function(e2) {
          return new Uint8Array(e2).buffer;
        }, uint8array: function(e2) {
          return new Uint8Array(e2);
        }, nodebuffer: function(e2) {
          return r.newBufferFrom(e2);
        } }, c.arraybuffer = { string: function(e2) {
          return s(new Uint8Array(e2));
        }, array: function(e2) {
          return f(new Uint8Array(e2), new Array(e2.byteLength));
        }, arraybuffer: n, uint8array: function(e2) {
          return new Uint8Array(e2);
        }, nodebuffer: function(e2) {
          return r.newBufferFrom(new Uint8Array(e2));
        } }, c.uint8array = { string: s, array: function(e2) {
          return f(e2, new Array(e2.length));
        }, arraybuffer: function(e2) {
          return e2.buffer;
        }, uint8array: n, nodebuffer: function(e2) {
          return r.newBufferFrom(e2);
        } }, c.nodebuffer = { string: s, array: function(e2) {
          return f(e2, new Array(e2.length));
        }, arraybuffer: function(e2) {
          return c.nodebuffer.uint8array(e2).buffer;
        }, uint8array: function(e2) {
          return f(e2, new Uint8Array(e2.length));
        }, nodebuffer: n }, a.transformTo = function(e2, t2) {
          if (t2 = t2 || "", !e2) return t2;
          a.checkSupport(e2);
          var r2 = a.getTypeOf(t2);
          return c[r2][e2](t2);
        }, a.resolve = function(e2) {
          for (var t2 = e2.split("/"), r2 = [], n2 = 0; n2 < t2.length; n2++) {
            var i2 = t2[n2];
            "." === i2 || "" === i2 && 0 !== n2 && n2 !== t2.length - 1 || (".." === i2 ? r2.pop() : r2.push(i2));
          }
          return r2.join("/");
        }, a.getTypeOf = function(e2) {
          return "string" == typeof e2 ? "string" : "[object Array]" === Object.prototype.toString.call(e2) ? "array" : o.nodebuffer && r.isBuffer(e2) ? "nodebuffer" : o.uint8array && e2 instanceof Uint8Array ? "uint8array" : o.arraybuffer && e2 instanceof ArrayBuffer ? "arraybuffer" : void 0;
        }, a.checkSupport = function(e2) {
          if (!o[e2.toLowerCase()]) throw new Error(e2 + " is not supported by this platform");
        }, a.MAX_VALUE_16BITS = 65535, a.MAX_VALUE_32BITS = -1, a.pretty = function(e2) {
          var t2, r2, n2 = "";
          for (r2 = 0; r2 < (e2 || "").length; r2++) n2 += "\\x" + ((t2 = e2.charCodeAt(r2)) < 16 ? "0" : "") + t2.toString(16).toUpperCase();
          return n2;
        }, a.delay = function(e2, t2, r2) {
          setImmediate(function() {
            e2.apply(r2 || null, t2 || []);
          });
        }, a.inherits = function(e2, t2) {
          function r2() {
          }
          r2.prototype = t2.prototype, e2.prototype = new r2();
        }, a.extend = function() {
          var e2, t2, r2 = {};
          for (e2 = 0; e2 < arguments.length; e2++) for (t2 in arguments[e2]) Object.prototype.hasOwnProperty.call(arguments[e2], t2) && void 0 === r2[t2] && (r2[t2] = arguments[e2][t2]);
          return r2;
        }, a.prepareContent = function(r2, e2, n2, i2, s2) {
          return u.Promise.resolve(e2).then(function(n3) {
            return o.blob && (n3 instanceof Blob || -1 !== ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(n3))) && "undefined" != typeof FileReader ? new u.Promise(function(t2, r3) {
              var e3 = new FileReader();
              e3.onload = function(e4) {
                t2(e4.target.result);
              }, e3.onerror = function(e4) {
                r3(e4.target.error);
              }, e3.readAsArrayBuffer(n3);
            }) : n3;
          }).then(function(e3) {
            var t2 = a.getTypeOf(e3);
            return t2 ? ("arraybuffer" === t2 ? e3 = a.transformTo("uint8array", e3) : "string" === t2 && (s2 ? e3 = h.decode(e3) : n2 && true !== i2 && (e3 = (function(e4) {
              return l(e4, o.uint8array ? new Uint8Array(e4.length) : new Array(e4.length));
            })(e3))), e3) : u.Promise.reject(new Error("Can't read the data of '" + r2 + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
          });
        };
      }, { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, setimmediate: 54 }], 33: [function(e, t, r) {
        "use strict";
        var n = e("./reader/readerFor"), i = e("./utils"), s = e("./signature"), a = e("./zipEntry"), o = e("./support");
        function h(e2) {
          this.files = [], this.loadOptions = e2;
        }
        h.prototype = { checkSignature: function(e2) {
          if (!this.reader.readAndCheckSignature(e2)) {
            this.reader.index -= 4;
            var t2 = this.reader.readString(4);
            throw new Error("Corrupted zip or bug: unexpected signature (" + i.pretty(t2) + ", expected " + i.pretty(e2) + ")");
          }
        }, isSignature: function(e2, t2) {
          var r2 = this.reader.index;
          this.reader.setIndex(e2);
          var n2 = this.reader.readString(4) === t2;
          return this.reader.setIndex(r2), n2;
        }, readBlockEndOfCentral: function() {
          this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
          var e2 = this.reader.readData(this.zipCommentLength), t2 = o.uint8array ? "uint8array" : "array", r2 = i.transformTo(t2, e2);
          this.zipComment = this.loadOptions.decodeFileName(r2);
        }, readBlockZip64EndOfCentral: function() {
          this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
          for (var e2, t2, r2, n2 = this.zip64EndOfCentralSize - 44; 0 < n2; ) e2 = this.reader.readInt(2), t2 = this.reader.readInt(4), r2 = this.reader.readData(t2), this.zip64ExtensibleData[e2] = { id: e2, length: t2, value: r2 };
        }, readBlockZip64EndOfCentralLocator: function() {
          if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
        }, readLocalFiles: function() {
          var e2, t2;
          for (e2 = 0; e2 < this.files.length; e2++) t2 = this.files[e2], this.reader.setIndex(t2.localHeaderOffset), this.checkSignature(s.LOCAL_FILE_HEADER), t2.readLocalPart(this.reader), t2.handleUTF8(), t2.processAttributes();
        }, readCentralDir: function() {
          var e2;
          for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER); ) (e2 = new a({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(e2);
          if (this.centralDirRecords !== this.files.length && 0 !== this.centralDirRecords && 0 === this.files.length) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
        }, readEndOfCentral: function() {
          var e2 = this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);
          if (e2 < 0) throw !this.isSignature(0, s.LOCAL_FILE_HEADER) ? new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html") : new Error("Corrupted zip: can't find end of central directory");
          this.reader.setIndex(e2);
          var t2 = e2;
          if (this.checkSignature(s.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === i.MAX_VALUE_16BITS || this.diskWithCentralDirStart === i.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === i.MAX_VALUE_16BITS || this.centralDirRecords === i.MAX_VALUE_16BITS || this.centralDirSize === i.MAX_VALUE_32BITS || this.centralDirOffset === i.MAX_VALUE_32BITS) {
            if (this.zip64 = true, (e2 = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
            if (this.reader.setIndex(e2), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, s.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
            this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
          }
          var r2 = this.centralDirOffset + this.centralDirSize;
          this.zip64 && (r2 += 20, r2 += 12 + this.zip64EndOfCentralSize);
          var n2 = t2 - r2;
          if (0 < n2) this.isSignature(t2, s.CENTRAL_FILE_HEADER) || (this.reader.zero = n2);
          else if (n2 < 0) throw new Error("Corrupted zip: missing " + Math.abs(n2) + " bytes.");
        }, prepareReader: function(e2) {
          this.reader = n(e2);
        }, load: function(e2) {
          this.prepareReader(e2), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
        } }, t.exports = h;
      }, { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utils": 32, "./zipEntry": 34 }], 34: [function(e, t, r) {
        "use strict";
        var n = e("./reader/readerFor"), s = e("./utils"), i = e("./compressedObject"), a = e("./crc32"), o = e("./utf8"), h = e("./compressions"), u = e("./support");
        function l(e2, t2) {
          this.options = e2, this.loadOptions = t2;
        }
        l.prototype = { isEncrypted: function() {
          return 1 == (1 & this.bitFlag);
        }, useUTF8: function() {
          return 2048 == (2048 & this.bitFlag);
        }, readLocalPart: function(e2) {
          var t2, r2;
          if (e2.skip(22), this.fileNameLength = e2.readInt(2), r2 = e2.readInt(2), this.fileName = e2.readData(this.fileNameLength), e2.skip(r2), -1 === this.compressedSize || -1 === this.uncompressedSize) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
          if (null === (t2 = (function(e3) {
            for (var t3 in h) if (Object.prototype.hasOwnProperty.call(h, t3) && h[t3].magic === e3) return h[t3];
            return null;
          })(this.compressionMethod))) throw new Error("Corrupted zip : compression " + s.pretty(this.compressionMethod) + " unknown (inner file : " + s.transformTo("string", this.fileName) + ")");
          this.decompressed = new i(this.compressedSize, this.uncompressedSize, this.crc32, t2, e2.readData(this.compressedSize));
        }, readCentralPart: function(e2) {
          this.versionMadeBy = e2.readInt(2), e2.skip(2), this.bitFlag = e2.readInt(2), this.compressionMethod = e2.readString(2), this.date = e2.readDate(), this.crc32 = e2.readInt(4), this.compressedSize = e2.readInt(4), this.uncompressedSize = e2.readInt(4);
          var t2 = e2.readInt(2);
          if (this.extraFieldsLength = e2.readInt(2), this.fileCommentLength = e2.readInt(2), this.diskNumberStart = e2.readInt(2), this.internalFileAttributes = e2.readInt(2), this.externalFileAttributes = e2.readInt(4), this.localHeaderOffset = e2.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
          e2.skip(t2), this.readExtraFields(e2), this.parseZIP64ExtraField(e2), this.fileComment = e2.readData(this.fileCommentLength);
        }, processAttributes: function() {
          this.unixPermissions = null, this.dosPermissions = null;
          var e2 = this.versionMadeBy >> 8;
          this.dir = !!(16 & this.externalFileAttributes), 0 == e2 && (this.dosPermissions = 63 & this.externalFileAttributes), 3 == e2 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || "/" !== this.fileNameStr.slice(-1) || (this.dir = true);
        }, parseZIP64ExtraField: function() {
          if (this.extraFields[1]) {
            var e2 = n(this.extraFields[1].value);
            this.uncompressedSize === s.MAX_VALUE_32BITS && (this.uncompressedSize = e2.readInt(8)), this.compressedSize === s.MAX_VALUE_32BITS && (this.compressedSize = e2.readInt(8)), this.localHeaderOffset === s.MAX_VALUE_32BITS && (this.localHeaderOffset = e2.readInt(8)), this.diskNumberStart === s.MAX_VALUE_32BITS && (this.diskNumberStart = e2.readInt(4));
          }
        }, readExtraFields: function(e2) {
          var t2, r2, n2, i2 = e2.index + this.extraFieldsLength;
          for (this.extraFields || (this.extraFields = {}); e2.index + 4 < i2; ) t2 = e2.readInt(2), r2 = e2.readInt(2), n2 = e2.readData(r2), this.extraFields[t2] = { id: t2, length: r2, value: n2 };
          e2.setIndex(i2);
        }, handleUTF8: function() {
          var e2 = u.uint8array ? "uint8array" : "array";
          if (this.useUTF8()) this.fileNameStr = o.utf8decode(this.fileName), this.fileCommentStr = o.utf8decode(this.fileComment);
          else {
            var t2 = this.findExtraFieldUnicodePath();
            if (null !== t2) this.fileNameStr = t2;
            else {
              var r2 = s.transformTo(e2, this.fileName);
              this.fileNameStr = this.loadOptions.decodeFileName(r2);
            }
            var n2 = this.findExtraFieldUnicodeComment();
            if (null !== n2) this.fileCommentStr = n2;
            else {
              var i2 = s.transformTo(e2, this.fileComment);
              this.fileCommentStr = this.loadOptions.decodeFileName(i2);
            }
          }
        }, findExtraFieldUnicodePath: function() {
          var e2 = this.extraFields[28789];
          if (e2) {
            var t2 = n(e2.value);
            return 1 !== t2.readInt(1) ? null : a(this.fileName) !== t2.readInt(4) ? null : o.utf8decode(t2.readData(e2.length - 5));
          }
          return null;
        }, findExtraFieldUnicodeComment: function() {
          var e2 = this.extraFields[25461];
          if (e2) {
            var t2 = n(e2.value);
            return 1 !== t2.readInt(1) ? null : a(this.fileComment) !== t2.readInt(4) ? null : o.utf8decode(t2.readData(e2.length - 5));
          }
          return null;
        } }, t.exports = l;
      }, { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 }], 35: [function(e, t, r) {
        "use strict";
        function n(e2, t2, r2) {
          this.name = e2, this.dir = r2.dir, this.date = r2.date, this.comment = r2.comment, this.unixPermissions = r2.unixPermissions, this.dosPermissions = r2.dosPermissions, this._data = t2, this._dataBinary = r2.binary, this.options = { compression: r2.compression, compressionOptions: r2.compressionOptions };
        }
        var s = e("./stream/StreamHelper"), i = e("./stream/DataWorker"), a = e("./utf8"), o = e("./compressedObject"), h = e("./stream/GenericWorker");
        n.prototype = { internalStream: function(e2) {
          var t2 = null, r2 = "string";
          try {
            if (!e2) throw new Error("No output type specified.");
            var n2 = "string" === (r2 = e2.toLowerCase()) || "text" === r2;
            "binarystring" !== r2 && "text" !== r2 || (r2 = "string"), t2 = this._decompressWorker();
            var i2 = !this._dataBinary;
            i2 && !n2 && (t2 = t2.pipe(new a.Utf8EncodeWorker())), !i2 && n2 && (t2 = t2.pipe(new a.Utf8DecodeWorker()));
          } catch (e3) {
            (t2 = new h("error")).error(e3);
          }
          return new s(t2, r2, "");
        }, async: function(e2, t2) {
          return this.internalStream(e2).accumulate(t2);
        }, nodeStream: function(e2, t2) {
          return this.internalStream(e2 || "nodebuffer").toNodejsStream(t2);
        }, _compressWorker: function(e2, t2) {
          if (this._data instanceof o && this._data.compression.magic === e2.magic) return this._data.getCompressedWorker();
          var r2 = this._decompressWorker();
          return this._dataBinary || (r2 = r2.pipe(new a.Utf8EncodeWorker())), o.createWorkerFrom(r2, e2, t2);
        }, _decompressWorker: function() {
          return this._data instanceof o ? this._data.getContentWorker() : this._data instanceof h ? this._data : new i(this._data);
        } };
        for (var u = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], l = function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, f = 0; f < u.length; f++) n.prototype[u[f]] = l;
        t.exports = n;
      }, { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 }], 36: [function(e, l, t) {
        (function(t2) {
          "use strict";
          var r, n, e2 = t2.MutationObserver || t2.WebKitMutationObserver;
          if (e2) {
            var i = 0, s = new e2(u), a = t2.document.createTextNode("");
            s.observe(a, { characterData: true }), r = function() {
              a.data = i = ++i % 2;
            };
          } else if (t2.setImmediate || void 0 === t2.MessageChannel) r = "document" in t2 && "onreadystatechange" in t2.document.createElement("script") ? function() {
            var e3 = t2.document.createElement("script");
            e3.onreadystatechange = function() {
              u(), e3.onreadystatechange = null, e3.parentNode.removeChild(e3), e3 = null;
            }, t2.document.documentElement.appendChild(e3);
          } : function() {
            setTimeout(u, 0);
          };
          else {
            var o = new t2.MessageChannel();
            o.port1.onmessage = u, r = function() {
              o.port2.postMessage(0);
            };
          }
          var h = [];
          function u() {
            var e3, t3;
            n = true;
            for (var r2 = h.length; r2; ) {
              for (t3 = h, h = [], e3 = -1; ++e3 < r2; ) t3[e3]();
              r2 = h.length;
            }
            n = false;
          }
          l.exports = function(e3) {
            1 !== h.push(e3) || n || r();
          };
        }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
      }, {}], 37: [function(e, t, r) {
        "use strict";
        var i = e("immediate");
        function u() {
        }
        var l = {}, s = ["REJECTED"], a = ["FULFILLED"], n = ["PENDING"];
        function o(e2) {
          if ("function" != typeof e2) throw new TypeError("resolver must be a function");
          this.state = n, this.queue = [], this.outcome = void 0, e2 !== u && d(this, e2);
        }
        function h(e2, t2, r2) {
          this.promise = e2, "function" == typeof t2 && (this.onFulfilled = t2, this.callFulfilled = this.otherCallFulfilled), "function" == typeof r2 && (this.onRejected = r2, this.callRejected = this.otherCallRejected);
        }
        function f(t2, r2, n2) {
          i(function() {
            var e2;
            try {
              e2 = r2(n2);
            } catch (e3) {
              return l.reject(t2, e3);
            }
            e2 === t2 ? l.reject(t2, new TypeError("Cannot resolve promise with itself")) : l.resolve(t2, e2);
          });
        }
        function c(e2) {
          var t2 = e2 && e2.then;
          if (e2 && ("object" == typeof e2 || "function" == typeof e2) && "function" == typeof t2) return function() {
            t2.apply(e2, arguments);
          };
        }
        function d(t2, e2) {
          var r2 = false;
          function n2(e3) {
            r2 || (r2 = true, l.reject(t2, e3));
          }
          function i2(e3) {
            r2 || (r2 = true, l.resolve(t2, e3));
          }
          var s2 = p(function() {
            e2(i2, n2);
          });
          "error" === s2.status && n2(s2.value);
        }
        function p(e2, t2) {
          var r2 = {};
          try {
            r2.value = e2(t2), r2.status = "success";
          } catch (e3) {
            r2.status = "error", r2.value = e3;
          }
          return r2;
        }
        (t.exports = o).prototype.finally = function(t2) {
          if ("function" != typeof t2) return this;
          var r2 = this.constructor;
          return this.then(function(e2) {
            return r2.resolve(t2()).then(function() {
              return e2;
            });
          }, function(e2) {
            return r2.resolve(t2()).then(function() {
              throw e2;
            });
          });
        }, o.prototype.catch = function(e2) {
          return this.then(null, e2);
        }, o.prototype.then = function(e2, t2) {
          if ("function" != typeof e2 && this.state === a || "function" != typeof t2 && this.state === s) return this;
          var r2 = new this.constructor(u);
          this.state !== n ? f(r2, this.state === a ? e2 : t2, this.outcome) : this.queue.push(new h(r2, e2, t2));
          return r2;
        }, h.prototype.callFulfilled = function(e2) {
          l.resolve(this.promise, e2);
        }, h.prototype.otherCallFulfilled = function(e2) {
          f(this.promise, this.onFulfilled, e2);
        }, h.prototype.callRejected = function(e2) {
          l.reject(this.promise, e2);
        }, h.prototype.otherCallRejected = function(e2) {
          f(this.promise, this.onRejected, e2);
        }, l.resolve = function(e2, t2) {
          var r2 = p(c, t2);
          if ("error" === r2.status) return l.reject(e2, r2.value);
          var n2 = r2.value;
          if (n2) d(e2, n2);
          else {
            e2.state = a, e2.outcome = t2;
            for (var i2 = -1, s2 = e2.queue.length; ++i2 < s2; ) e2.queue[i2].callFulfilled(t2);
          }
          return e2;
        }, l.reject = function(e2, t2) {
          e2.state = s, e2.outcome = t2;
          for (var r2 = -1, n2 = e2.queue.length; ++r2 < n2; ) e2.queue[r2].callRejected(t2);
          return e2;
        }, o.resolve = function(e2) {
          if (e2 instanceof this) return e2;
          return l.resolve(new this(u), e2);
        }, o.reject = function(e2) {
          var t2 = new this(u);
          return l.reject(t2, e2);
        }, o.all = function(e2) {
          var r2 = this;
          if ("[object Array]" !== Object.prototype.toString.call(e2)) return this.reject(new TypeError("must be an array"));
          var n2 = e2.length, i2 = false;
          if (!n2) return this.resolve([]);
          var s2 = new Array(n2), a2 = 0, t2 = -1, o2 = new this(u);
          for (; ++t2 < n2; ) h2(e2[t2], t2);
          return o2;
          function h2(e3, t3) {
            r2.resolve(e3).then(function(e4) {
              s2[t3] = e4, ++a2 !== n2 || i2 || (i2 = true, l.resolve(o2, s2));
            }, function(e4) {
              i2 || (i2 = true, l.reject(o2, e4));
            });
          }
        }, o.race = function(e2) {
          var t2 = this;
          if ("[object Array]" !== Object.prototype.toString.call(e2)) return this.reject(new TypeError("must be an array"));
          var r2 = e2.length, n2 = false;
          if (!r2) return this.resolve([]);
          var i2 = -1, s2 = new this(u);
          for (; ++i2 < r2; ) a2 = e2[i2], t2.resolve(a2).then(function(e3) {
            n2 || (n2 = true, l.resolve(s2, e3));
          }, function(e3) {
            n2 || (n2 = true, l.reject(s2, e3));
          });
          var a2;
          return s2;
        };
      }, { immediate: 36 }], 38: [function(e, t, r) {
        "use strict";
        var n = {};
        (0, e("./lib/utils/common").assign)(n, e("./lib/deflate"), e("./lib/inflate"), e("./lib/zlib/constants")), t.exports = n;
      }, { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 }], 39: [function(e, t, r) {
        "use strict";
        var a = e("./zlib/deflate"), o = e("./utils/common"), h = e("./utils/strings"), i = e("./zlib/messages"), s = e("./zlib/zstream"), u = Object.prototype.toString, l = 0, f = -1, c = 0, d = 8;
        function p(e2) {
          if (!(this instanceof p)) return new p(e2);
          this.options = o.assign({ level: f, method: d, chunkSize: 16384, windowBits: 15, memLevel: 8, strategy: c, to: "" }, e2 || {});
          var t2 = this.options;
          t2.raw && 0 < t2.windowBits ? t2.windowBits = -t2.windowBits : t2.gzip && 0 < t2.windowBits && t2.windowBits < 16 && (t2.windowBits += 16), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new s(), this.strm.avail_out = 0;
          var r2 = a.deflateInit2(this.strm, t2.level, t2.method, t2.windowBits, t2.memLevel, t2.strategy);
          if (r2 !== l) throw new Error(i[r2]);
          if (t2.header && a.deflateSetHeader(this.strm, t2.header), t2.dictionary) {
            var n2;
            if (n2 = "string" == typeof t2.dictionary ? h.string2buf(t2.dictionary) : "[object ArrayBuffer]" === u.call(t2.dictionary) ? new Uint8Array(t2.dictionary) : t2.dictionary, (r2 = a.deflateSetDictionary(this.strm, n2)) !== l) throw new Error(i[r2]);
            this._dict_set = true;
          }
        }
        function n(e2, t2) {
          var r2 = new p(t2);
          if (r2.push(e2, true), r2.err) throw r2.msg || i[r2.err];
          return r2.result;
        }
        p.prototype.push = function(e2, t2) {
          var r2, n2, i2 = this.strm, s2 = this.options.chunkSize;
          if (this.ended) return false;
          n2 = t2 === ~~t2 ? t2 : true === t2 ? 4 : 0, "string" == typeof e2 ? i2.input = h.string2buf(e2) : "[object ArrayBuffer]" === u.call(e2) ? i2.input = new Uint8Array(e2) : i2.input = e2, i2.next_in = 0, i2.avail_in = i2.input.length;
          do {
            if (0 === i2.avail_out && (i2.output = new o.Buf8(s2), i2.next_out = 0, i2.avail_out = s2), 1 !== (r2 = a.deflate(i2, n2)) && r2 !== l) return this.onEnd(r2), !(this.ended = true);
            0 !== i2.avail_out && (0 !== i2.avail_in || 4 !== n2 && 2 !== n2) || ("string" === this.options.to ? this.onData(h.buf2binstring(o.shrinkBuf(i2.output, i2.next_out))) : this.onData(o.shrinkBuf(i2.output, i2.next_out)));
          } while ((0 < i2.avail_in || 0 === i2.avail_out) && 1 !== r2);
          return 4 === n2 ? (r2 = a.deflateEnd(this.strm), this.onEnd(r2), this.ended = true, r2 === l) : 2 !== n2 || (this.onEnd(l), !(i2.avail_out = 0));
        }, p.prototype.onData = function(e2) {
          this.chunks.push(e2);
        }, p.prototype.onEnd = function(e2) {
          e2 === l && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = e2, this.msg = this.strm.msg;
        }, r.Deflate = p, r.deflate = n, r.deflateRaw = function(e2, t2) {
          return (t2 = t2 || {}).raw = true, n(e2, t2);
        }, r.gzip = function(e2, t2) {
          return (t2 = t2 || {}).gzip = true, n(e2, t2);
        };
      }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 }], 40: [function(e, t, r) {
        "use strict";
        var c = e("./zlib/inflate"), d = e("./utils/common"), p = e("./utils/strings"), m = e("./zlib/constants"), n = e("./zlib/messages"), i = e("./zlib/zstream"), s = e("./zlib/gzheader"), _ = Object.prototype.toString;
        function a(e2) {
          if (!(this instanceof a)) return new a(e2);
          this.options = d.assign({ chunkSize: 16384, windowBits: 0, to: "" }, e2 || {});
          var t2 = this.options;
          t2.raw && 0 <= t2.windowBits && t2.windowBits < 16 && (t2.windowBits = -t2.windowBits, 0 === t2.windowBits && (t2.windowBits = -15)), !(0 <= t2.windowBits && t2.windowBits < 16) || e2 && e2.windowBits || (t2.windowBits += 32), 15 < t2.windowBits && t2.windowBits < 48 && 0 == (15 & t2.windowBits) && (t2.windowBits |= 15), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new i(), this.strm.avail_out = 0;
          var r2 = c.inflateInit2(this.strm, t2.windowBits);
          if (r2 !== m.Z_OK) throw new Error(n[r2]);
          this.header = new s(), c.inflateGetHeader(this.strm, this.header);
        }
        function o(e2, t2) {
          var r2 = new a(t2);
          if (r2.push(e2, true), r2.err) throw r2.msg || n[r2.err];
          return r2.result;
        }
        a.prototype.push = function(e2, t2) {
          var r2, n2, i2, s2, a2, o2, h = this.strm, u = this.options.chunkSize, l = this.options.dictionary, f = false;
          if (this.ended) return false;
          n2 = t2 === ~~t2 ? t2 : true === t2 ? m.Z_FINISH : m.Z_NO_FLUSH, "string" == typeof e2 ? h.input = p.binstring2buf(e2) : "[object ArrayBuffer]" === _.call(e2) ? h.input = new Uint8Array(e2) : h.input = e2, h.next_in = 0, h.avail_in = h.input.length;
          do {
            if (0 === h.avail_out && (h.output = new d.Buf8(u), h.next_out = 0, h.avail_out = u), (r2 = c.inflate(h, m.Z_NO_FLUSH)) === m.Z_NEED_DICT && l && (o2 = "string" == typeof l ? p.string2buf(l) : "[object ArrayBuffer]" === _.call(l) ? new Uint8Array(l) : l, r2 = c.inflateSetDictionary(this.strm, o2)), r2 === m.Z_BUF_ERROR && true === f && (r2 = m.Z_OK, f = false), r2 !== m.Z_STREAM_END && r2 !== m.Z_OK) return this.onEnd(r2), !(this.ended = true);
            h.next_out && (0 !== h.avail_out && r2 !== m.Z_STREAM_END && (0 !== h.avail_in || n2 !== m.Z_FINISH && n2 !== m.Z_SYNC_FLUSH) || ("string" === this.options.to ? (i2 = p.utf8border(h.output, h.next_out), s2 = h.next_out - i2, a2 = p.buf2string(h.output, i2), h.next_out = s2, h.avail_out = u - s2, s2 && d.arraySet(h.output, h.output, i2, s2, 0), this.onData(a2)) : this.onData(d.shrinkBuf(h.output, h.next_out)))), 0 === h.avail_in && 0 === h.avail_out && (f = true);
          } while ((0 < h.avail_in || 0 === h.avail_out) && r2 !== m.Z_STREAM_END);
          return r2 === m.Z_STREAM_END && (n2 = m.Z_FINISH), n2 === m.Z_FINISH ? (r2 = c.inflateEnd(this.strm), this.onEnd(r2), this.ended = true, r2 === m.Z_OK) : n2 !== m.Z_SYNC_FLUSH || (this.onEnd(m.Z_OK), !(h.avail_out = 0));
        }, a.prototype.onData = function(e2) {
          this.chunks.push(e2);
        }, a.prototype.onEnd = function(e2) {
          e2 === m.Z_OK && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = d.flattenChunks(this.chunks)), this.chunks = [], this.err = e2, this.msg = this.strm.msg;
        }, r.Inflate = a, r.inflate = o, r.inflateRaw = function(e2, t2) {
          return (t2 = t2 || {}).raw = true, o(e2, t2);
        }, r.ungzip = o;
      }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/constants": 44, "./zlib/gzheader": 47, "./zlib/inflate": 49, "./zlib/messages": 51, "./zlib/zstream": 53 }], 41: [function(e, t, r) {
        "use strict";
        var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Int32Array;
        r.assign = function(e2) {
          for (var t2 = Array.prototype.slice.call(arguments, 1); t2.length; ) {
            var r2 = t2.shift();
            if (r2) {
              if ("object" != typeof r2) throw new TypeError(r2 + "must be non-object");
              for (var n2 in r2) r2.hasOwnProperty(n2) && (e2[n2] = r2[n2]);
            }
          }
          return e2;
        }, r.shrinkBuf = function(e2, t2) {
          return e2.length === t2 ? e2 : e2.subarray ? e2.subarray(0, t2) : (e2.length = t2, e2);
        };
        var i = { arraySet: function(e2, t2, r2, n2, i2) {
          if (t2.subarray && e2.subarray) e2.set(t2.subarray(r2, r2 + n2), i2);
          else for (var s2 = 0; s2 < n2; s2++) e2[i2 + s2] = t2[r2 + s2];
        }, flattenChunks: function(e2) {
          var t2, r2, n2, i2, s2, a;
          for (t2 = n2 = 0, r2 = e2.length; t2 < r2; t2++) n2 += e2[t2].length;
          for (a = new Uint8Array(n2), t2 = i2 = 0, r2 = e2.length; t2 < r2; t2++) s2 = e2[t2], a.set(s2, i2), i2 += s2.length;
          return a;
        } }, s = { arraySet: function(e2, t2, r2, n2, i2) {
          for (var s2 = 0; s2 < n2; s2++) e2[i2 + s2] = t2[r2 + s2];
        }, flattenChunks: function(e2) {
          return [].concat.apply([], e2);
        } };
        r.setTyped = function(e2) {
          e2 ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, i)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, s));
        }, r.setTyped(n);
      }, {}], 42: [function(e, t, r) {
        "use strict";
        var h = e("./common"), i = true, s = true;
        try {
          String.fromCharCode.apply(null, [0]);
        } catch (e2) {
          i = false;
        }
        try {
          String.fromCharCode.apply(null, new Uint8Array(1));
        } catch (e2) {
          s = false;
        }
        for (var u = new h.Buf8(256), n = 0; n < 256; n++) u[n] = 252 <= n ? 6 : 248 <= n ? 5 : 240 <= n ? 4 : 224 <= n ? 3 : 192 <= n ? 2 : 1;
        function l(e2, t2) {
          if (t2 < 65537 && (e2.subarray && s || !e2.subarray && i)) return String.fromCharCode.apply(null, h.shrinkBuf(e2, t2));
          for (var r2 = "", n2 = 0; n2 < t2; n2++) r2 += String.fromCharCode(e2[n2]);
          return r2;
        }
        u[254] = u[254] = 1, r.string2buf = function(e2) {
          var t2, r2, n2, i2, s2, a = e2.length, o = 0;
          for (i2 = 0; i2 < a; i2++) 55296 == (64512 & (r2 = e2.charCodeAt(i2))) && i2 + 1 < a && 56320 == (64512 & (n2 = e2.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), o += r2 < 128 ? 1 : r2 < 2048 ? 2 : r2 < 65536 ? 3 : 4;
          for (t2 = new h.Buf8(o), i2 = s2 = 0; s2 < o; i2++) 55296 == (64512 & (r2 = e2.charCodeAt(i2))) && i2 + 1 < a && 56320 == (64512 & (n2 = e2.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), r2 < 128 ? t2[s2++] = r2 : (r2 < 2048 ? t2[s2++] = 192 | r2 >>> 6 : (r2 < 65536 ? t2[s2++] = 224 | r2 >>> 12 : (t2[s2++] = 240 | r2 >>> 18, t2[s2++] = 128 | r2 >>> 12 & 63), t2[s2++] = 128 | r2 >>> 6 & 63), t2[s2++] = 128 | 63 & r2);
          return t2;
        }, r.buf2binstring = function(e2) {
          return l(e2, e2.length);
        }, r.binstring2buf = function(e2) {
          for (var t2 = new h.Buf8(e2.length), r2 = 0, n2 = t2.length; r2 < n2; r2++) t2[r2] = e2.charCodeAt(r2);
          return t2;
        }, r.buf2string = function(e2, t2) {
          var r2, n2, i2, s2, a = t2 || e2.length, o = new Array(2 * a);
          for (r2 = n2 = 0; r2 < a; ) if ((i2 = e2[r2++]) < 128) o[n2++] = i2;
          else if (4 < (s2 = u[i2])) o[n2++] = 65533, r2 += s2 - 1;
          else {
            for (i2 &= 2 === s2 ? 31 : 3 === s2 ? 15 : 7; 1 < s2 && r2 < a; ) i2 = i2 << 6 | 63 & e2[r2++], s2--;
            1 < s2 ? o[n2++] = 65533 : i2 < 65536 ? o[n2++] = i2 : (i2 -= 65536, o[n2++] = 55296 | i2 >> 10 & 1023, o[n2++] = 56320 | 1023 & i2);
          }
          return l(o, n2);
        }, r.utf8border = function(e2, t2) {
          var r2;
          for ((t2 = t2 || e2.length) > e2.length && (t2 = e2.length), r2 = t2 - 1; 0 <= r2 && 128 == (192 & e2[r2]); ) r2--;
          return r2 < 0 ? t2 : 0 === r2 ? t2 : r2 + u[e2[r2]] > t2 ? r2 : t2;
        };
      }, { "./common": 41 }], 43: [function(e, t, r) {
        "use strict";
        t.exports = function(e2, t2, r2, n) {
          for (var i = 65535 & e2 | 0, s = e2 >>> 16 & 65535 | 0, a = 0; 0 !== r2; ) {
            for (r2 -= a = 2e3 < r2 ? 2e3 : r2; s = s + (i = i + t2[n++] | 0) | 0, --a; ) ;
            i %= 65521, s %= 65521;
          }
          return i | s << 16 | 0;
        };
      }, {}], 44: [function(e, t, r) {
        "use strict";
        t.exports = { Z_NO_FLUSH: 0, Z_PARTIAL_FLUSH: 1, Z_SYNC_FLUSH: 2, Z_FULL_FLUSH: 3, Z_FINISH: 4, Z_BLOCK: 5, Z_TREES: 6, Z_OK: 0, Z_STREAM_END: 1, Z_NEED_DICT: 2, Z_ERRNO: -1, Z_STREAM_ERROR: -2, Z_DATA_ERROR: -3, Z_BUF_ERROR: -5, Z_NO_COMPRESSION: 0, Z_BEST_SPEED: 1, Z_BEST_COMPRESSION: 9, Z_DEFAULT_COMPRESSION: -1, Z_FILTERED: 1, Z_HUFFMAN_ONLY: 2, Z_RLE: 3, Z_FIXED: 4, Z_DEFAULT_STRATEGY: 0, Z_BINARY: 0, Z_TEXT: 1, Z_UNKNOWN: 2, Z_DEFLATED: 8 };
      }, {}], 45: [function(e, t, r) {
        "use strict";
        var o = (function() {
          for (var e2, t2 = [], r2 = 0; r2 < 256; r2++) {
            e2 = r2;
            for (var n = 0; n < 8; n++) e2 = 1 & e2 ? 3988292384 ^ e2 >>> 1 : e2 >>> 1;
            t2[r2] = e2;
          }
          return t2;
        })();
        t.exports = function(e2, t2, r2, n) {
          var i = o, s = n + r2;
          e2 ^= -1;
          for (var a = n; a < s; a++) e2 = e2 >>> 8 ^ i[255 & (e2 ^ t2[a])];
          return -1 ^ e2;
        };
      }, {}], 46: [function(e, t, r) {
        "use strict";
        var h, c = e("../utils/common"), u = e("./trees"), d = e("./adler32"), p = e("./crc32"), n = e("./messages"), l = 0, f = 4, m = 0, _ = -2, g = -1, b = 4, i = 2, v = 8, y = 9, s = 286, a = 30, o = 19, w = 2 * s + 1, k = 15, x = 3, S = 258, z = S + x + 1, C = 42, E = 113, A = 1, I = 2, O = 3, B = 4;
        function R(e2, t2) {
          return e2.msg = n[t2], t2;
        }
        function T(e2) {
          return (e2 << 1) - (4 < e2 ? 9 : 0);
        }
        function D(e2) {
          for (var t2 = e2.length; 0 <= --t2; ) e2[t2] = 0;
        }
        function F(e2) {
          var t2 = e2.state, r2 = t2.pending;
          r2 > e2.avail_out && (r2 = e2.avail_out), 0 !== r2 && (c.arraySet(e2.output, t2.pending_buf, t2.pending_out, r2, e2.next_out), e2.next_out += r2, t2.pending_out += r2, e2.total_out += r2, e2.avail_out -= r2, t2.pending -= r2, 0 === t2.pending && (t2.pending_out = 0));
        }
        function N(e2, t2) {
          u._tr_flush_block(e2, 0 <= e2.block_start ? e2.block_start : -1, e2.strstart - e2.block_start, t2), e2.block_start = e2.strstart, F(e2.strm);
        }
        function U(e2, t2) {
          e2.pending_buf[e2.pending++] = t2;
        }
        function P(e2, t2) {
          e2.pending_buf[e2.pending++] = t2 >>> 8 & 255, e2.pending_buf[e2.pending++] = 255 & t2;
        }
        function L(e2, t2) {
          var r2, n2, i2 = e2.max_chain_length, s2 = e2.strstart, a2 = e2.prev_length, o2 = e2.nice_match, h2 = e2.strstart > e2.w_size - z ? e2.strstart - (e2.w_size - z) : 0, u2 = e2.window, l2 = e2.w_mask, f2 = e2.prev, c2 = e2.strstart + S, d2 = u2[s2 + a2 - 1], p2 = u2[s2 + a2];
          e2.prev_length >= e2.good_match && (i2 >>= 2), o2 > e2.lookahead && (o2 = e2.lookahead);
          do {
            if (u2[(r2 = t2) + a2] === p2 && u2[r2 + a2 - 1] === d2 && u2[r2] === u2[s2] && u2[++r2] === u2[s2 + 1]) {
              s2 += 2, r2++;
              do {
              } while (u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && s2 < c2);
              if (n2 = S - (c2 - s2), s2 = c2 - S, a2 < n2) {
                if (e2.match_start = t2, o2 <= (a2 = n2)) break;
                d2 = u2[s2 + a2 - 1], p2 = u2[s2 + a2];
              }
            }
          } while ((t2 = f2[t2 & l2]) > h2 && 0 != --i2);
          return a2 <= e2.lookahead ? a2 : e2.lookahead;
        }
        function j(e2) {
          var t2, r2, n2, i2, s2, a2, o2, h2, u2, l2, f2 = e2.w_size;
          do {
            if (i2 = e2.window_size - e2.lookahead - e2.strstart, e2.strstart >= f2 + (f2 - z)) {
              for (c.arraySet(e2.window, e2.window, f2, f2, 0), e2.match_start -= f2, e2.strstart -= f2, e2.block_start -= f2, t2 = r2 = e2.hash_size; n2 = e2.head[--t2], e2.head[t2] = f2 <= n2 ? n2 - f2 : 0, --r2; ) ;
              for (t2 = r2 = f2; n2 = e2.prev[--t2], e2.prev[t2] = f2 <= n2 ? n2 - f2 : 0, --r2; ) ;
              i2 += f2;
            }
            if (0 === e2.strm.avail_in) break;
            if (a2 = e2.strm, o2 = e2.window, h2 = e2.strstart + e2.lookahead, u2 = i2, l2 = void 0, l2 = a2.avail_in, u2 < l2 && (l2 = u2), r2 = 0 === l2 ? 0 : (a2.avail_in -= l2, c.arraySet(o2, a2.input, a2.next_in, l2, h2), 1 === a2.state.wrap ? a2.adler = d(a2.adler, o2, l2, h2) : 2 === a2.state.wrap && (a2.adler = p(a2.adler, o2, l2, h2)), a2.next_in += l2, a2.total_in += l2, l2), e2.lookahead += r2, e2.lookahead + e2.insert >= x) for (s2 = e2.strstart - e2.insert, e2.ins_h = e2.window[s2], e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[s2 + 1]) & e2.hash_mask; e2.insert && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[s2 + x - 1]) & e2.hash_mask, e2.prev[s2 & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = s2, s2++, e2.insert--, !(e2.lookahead + e2.insert < x)); ) ;
          } while (e2.lookahead < z && 0 !== e2.strm.avail_in);
        }
        function Z(e2, t2) {
          for (var r2, n2; ; ) {
            if (e2.lookahead < z) {
              if (j(e2), e2.lookahead < z && t2 === l) return A;
              if (0 === e2.lookahead) break;
            }
            if (r2 = 0, e2.lookahead >= x && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), 0 !== r2 && e2.strstart - r2 <= e2.w_size - z && (e2.match_length = L(e2, r2)), e2.match_length >= x) if (n2 = u._tr_tally(e2, e2.strstart - e2.match_start, e2.match_length - x), e2.lookahead -= e2.match_length, e2.match_length <= e2.max_lazy_match && e2.lookahead >= x) {
              for (e2.match_length--; e2.strstart++, e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart, 0 != --e2.match_length; ) ;
              e2.strstart++;
            } else e2.strstart += e2.match_length, e2.match_length = 0, e2.ins_h = e2.window[e2.strstart], e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + 1]) & e2.hash_mask;
            else n2 = u._tr_tally(e2, 0, e2.window[e2.strstart]), e2.lookahead--, e2.strstart++;
            if (n2 && (N(e2, false), 0 === e2.strm.avail_out)) return A;
          }
          return e2.insert = e2.strstart < x - 1 ? e2.strstart : x - 1, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : e2.last_lit && (N(e2, false), 0 === e2.strm.avail_out) ? A : I;
        }
        function W(e2, t2) {
          for (var r2, n2, i2; ; ) {
            if (e2.lookahead < z) {
              if (j(e2), e2.lookahead < z && t2 === l) return A;
              if (0 === e2.lookahead) break;
            }
            if (r2 = 0, e2.lookahead >= x && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), e2.prev_length = e2.match_length, e2.prev_match = e2.match_start, e2.match_length = x - 1, 0 !== r2 && e2.prev_length < e2.max_lazy_match && e2.strstart - r2 <= e2.w_size - z && (e2.match_length = L(e2, r2), e2.match_length <= 5 && (1 === e2.strategy || e2.match_length === x && 4096 < e2.strstart - e2.match_start) && (e2.match_length = x - 1)), e2.prev_length >= x && e2.match_length <= e2.prev_length) {
              for (i2 = e2.strstart + e2.lookahead - x, n2 = u._tr_tally(e2, e2.strstart - 1 - e2.prev_match, e2.prev_length - x), e2.lookahead -= e2.prev_length - 1, e2.prev_length -= 2; ++e2.strstart <= i2 && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), 0 != --e2.prev_length; ) ;
              if (e2.match_available = 0, e2.match_length = x - 1, e2.strstart++, n2 && (N(e2, false), 0 === e2.strm.avail_out)) return A;
            } else if (e2.match_available) {
              if ((n2 = u._tr_tally(e2, 0, e2.window[e2.strstart - 1])) && N(e2, false), e2.strstart++, e2.lookahead--, 0 === e2.strm.avail_out) return A;
            } else e2.match_available = 1, e2.strstart++, e2.lookahead--;
          }
          return e2.match_available && (n2 = u._tr_tally(e2, 0, e2.window[e2.strstart - 1]), e2.match_available = 0), e2.insert = e2.strstart < x - 1 ? e2.strstart : x - 1, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : e2.last_lit && (N(e2, false), 0 === e2.strm.avail_out) ? A : I;
        }
        function M(e2, t2, r2, n2, i2) {
          this.good_length = e2, this.max_lazy = t2, this.nice_length = r2, this.max_chain = n2, this.func = i2;
        }
        function H() {
          this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = v, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new c.Buf16(2 * w), this.dyn_dtree = new c.Buf16(2 * (2 * a + 1)), this.bl_tree = new c.Buf16(2 * (2 * o + 1)), D(this.dyn_ltree), D(this.dyn_dtree), D(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new c.Buf16(k + 1), this.heap = new c.Buf16(2 * s + 1), D(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new c.Buf16(2 * s + 1), D(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
        }
        function G(e2) {
          var t2;
          return e2 && e2.state ? (e2.total_in = e2.total_out = 0, e2.data_type = i, (t2 = e2.state).pending = 0, t2.pending_out = 0, t2.wrap < 0 && (t2.wrap = -t2.wrap), t2.status = t2.wrap ? C : E, e2.adler = 2 === t2.wrap ? 0 : 1, t2.last_flush = l, u._tr_init(t2), m) : R(e2, _);
        }
        function K(e2) {
          var t2 = G(e2);
          return t2 === m && (function(e3) {
            e3.window_size = 2 * e3.w_size, D(e3.head), e3.max_lazy_match = h[e3.level].max_lazy, e3.good_match = h[e3.level].good_length, e3.nice_match = h[e3.level].nice_length, e3.max_chain_length = h[e3.level].max_chain, e3.strstart = 0, e3.block_start = 0, e3.lookahead = 0, e3.insert = 0, e3.match_length = e3.prev_length = x - 1, e3.match_available = 0, e3.ins_h = 0;
          })(e2.state), t2;
        }
        function Y(e2, t2, r2, n2, i2, s2) {
          if (!e2) return _;
          var a2 = 1;
          if (t2 === g && (t2 = 6), n2 < 0 ? (a2 = 0, n2 = -n2) : 15 < n2 && (a2 = 2, n2 -= 16), i2 < 1 || y < i2 || r2 !== v || n2 < 8 || 15 < n2 || t2 < 0 || 9 < t2 || s2 < 0 || b < s2) return R(e2, _);
          8 === n2 && (n2 = 9);
          var o2 = new H();
          return (e2.state = o2).strm = e2, o2.wrap = a2, o2.gzhead = null, o2.w_bits = n2, o2.w_size = 1 << o2.w_bits, o2.w_mask = o2.w_size - 1, o2.hash_bits = i2 + 7, o2.hash_size = 1 << o2.hash_bits, o2.hash_mask = o2.hash_size - 1, o2.hash_shift = ~~((o2.hash_bits + x - 1) / x), o2.window = new c.Buf8(2 * o2.w_size), o2.head = new c.Buf16(o2.hash_size), o2.prev = new c.Buf16(o2.w_size), o2.lit_bufsize = 1 << i2 + 6, o2.pending_buf_size = 4 * o2.lit_bufsize, o2.pending_buf = new c.Buf8(o2.pending_buf_size), o2.d_buf = 1 * o2.lit_bufsize, o2.l_buf = 3 * o2.lit_bufsize, o2.level = t2, o2.strategy = s2, o2.method = r2, K(e2);
        }
        h = [new M(0, 0, 0, 0, function(e2, t2) {
          var r2 = 65535;
          for (r2 > e2.pending_buf_size - 5 && (r2 = e2.pending_buf_size - 5); ; ) {
            if (e2.lookahead <= 1) {
              if (j(e2), 0 === e2.lookahead && t2 === l) return A;
              if (0 === e2.lookahead) break;
            }
            e2.strstart += e2.lookahead, e2.lookahead = 0;
            var n2 = e2.block_start + r2;
            if ((0 === e2.strstart || e2.strstart >= n2) && (e2.lookahead = e2.strstart - n2, e2.strstart = n2, N(e2, false), 0 === e2.strm.avail_out)) return A;
            if (e2.strstart - e2.block_start >= e2.w_size - z && (N(e2, false), 0 === e2.strm.avail_out)) return A;
          }
          return e2.insert = 0, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : (e2.strstart > e2.block_start && (N(e2, false), e2.strm.avail_out), A);
        }), new M(4, 4, 8, 4, Z), new M(4, 5, 16, 8, Z), new M(4, 6, 32, 32, Z), new M(4, 4, 16, 16, W), new M(8, 16, 32, 32, W), new M(8, 16, 128, 128, W), new M(8, 32, 128, 256, W), new M(32, 128, 258, 1024, W), new M(32, 258, 258, 4096, W)], r.deflateInit = function(e2, t2) {
          return Y(e2, t2, v, 15, 8, 0);
        }, r.deflateInit2 = Y, r.deflateReset = K, r.deflateResetKeep = G, r.deflateSetHeader = function(e2, t2) {
          return e2 && e2.state ? 2 !== e2.state.wrap ? _ : (e2.state.gzhead = t2, m) : _;
        }, r.deflate = function(e2, t2) {
          var r2, n2, i2, s2;
          if (!e2 || !e2.state || 5 < t2 || t2 < 0) return e2 ? R(e2, _) : _;
          if (n2 = e2.state, !e2.output || !e2.input && 0 !== e2.avail_in || 666 === n2.status && t2 !== f) return R(e2, 0 === e2.avail_out ? -5 : _);
          if (n2.strm = e2, r2 = n2.last_flush, n2.last_flush = t2, n2.status === C) if (2 === n2.wrap) e2.adler = 0, U(n2, 31), U(n2, 139), U(n2, 8), n2.gzhead ? (U(n2, (n2.gzhead.text ? 1 : 0) + (n2.gzhead.hcrc ? 2 : 0) + (n2.gzhead.extra ? 4 : 0) + (n2.gzhead.name ? 8 : 0) + (n2.gzhead.comment ? 16 : 0)), U(n2, 255 & n2.gzhead.time), U(n2, n2.gzhead.time >> 8 & 255), U(n2, n2.gzhead.time >> 16 & 255), U(n2, n2.gzhead.time >> 24 & 255), U(n2, 9 === n2.level ? 2 : 2 <= n2.strategy || n2.level < 2 ? 4 : 0), U(n2, 255 & n2.gzhead.os), n2.gzhead.extra && n2.gzhead.extra.length && (U(n2, 255 & n2.gzhead.extra.length), U(n2, n2.gzhead.extra.length >> 8 & 255)), n2.gzhead.hcrc && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending, 0)), n2.gzindex = 0, n2.status = 69) : (U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 9 === n2.level ? 2 : 2 <= n2.strategy || n2.level < 2 ? 4 : 0), U(n2, 3), n2.status = E);
          else {
            var a2 = v + (n2.w_bits - 8 << 4) << 8;
            a2 |= (2 <= n2.strategy || n2.level < 2 ? 0 : n2.level < 6 ? 1 : 6 === n2.level ? 2 : 3) << 6, 0 !== n2.strstart && (a2 |= 32), a2 += 31 - a2 % 31, n2.status = E, P(n2, a2), 0 !== n2.strstart && (P(n2, e2.adler >>> 16), P(n2, 65535 & e2.adler)), e2.adler = 1;
          }
          if (69 === n2.status) if (n2.gzhead.extra) {
            for (i2 = n2.pending; n2.gzindex < (65535 & n2.gzhead.extra.length) && (n2.pending !== n2.pending_buf_size || (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending !== n2.pending_buf_size)); ) U(n2, 255 & n2.gzhead.extra[n2.gzindex]), n2.gzindex++;
            n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), n2.gzindex === n2.gzhead.extra.length && (n2.gzindex = 0, n2.status = 73);
          } else n2.status = 73;
          if (73 === n2.status) if (n2.gzhead.name) {
            i2 = n2.pending;
            do {
              if (n2.pending === n2.pending_buf_size && (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending === n2.pending_buf_size)) {
                s2 = 1;
                break;
              }
              s2 = n2.gzindex < n2.gzhead.name.length ? 255 & n2.gzhead.name.charCodeAt(n2.gzindex++) : 0, U(n2, s2);
            } while (0 !== s2);
            n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), 0 === s2 && (n2.gzindex = 0, n2.status = 91);
          } else n2.status = 91;
          if (91 === n2.status) if (n2.gzhead.comment) {
            i2 = n2.pending;
            do {
              if (n2.pending === n2.pending_buf_size && (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending === n2.pending_buf_size)) {
                s2 = 1;
                break;
              }
              s2 = n2.gzindex < n2.gzhead.comment.length ? 255 & n2.gzhead.comment.charCodeAt(n2.gzindex++) : 0, U(n2, s2);
            } while (0 !== s2);
            n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), 0 === s2 && (n2.status = 103);
          } else n2.status = 103;
          if (103 === n2.status && (n2.gzhead.hcrc ? (n2.pending + 2 > n2.pending_buf_size && F(e2), n2.pending + 2 <= n2.pending_buf_size && (U(n2, 255 & e2.adler), U(n2, e2.adler >> 8 & 255), e2.adler = 0, n2.status = E)) : n2.status = E), 0 !== n2.pending) {
            if (F(e2), 0 === e2.avail_out) return n2.last_flush = -1, m;
          } else if (0 === e2.avail_in && T(t2) <= T(r2) && t2 !== f) return R(e2, -5);
          if (666 === n2.status && 0 !== e2.avail_in) return R(e2, -5);
          if (0 !== e2.avail_in || 0 !== n2.lookahead || t2 !== l && 666 !== n2.status) {
            var o2 = 2 === n2.strategy ? (function(e3, t3) {
              for (var r3; ; ) {
                if (0 === e3.lookahead && (j(e3), 0 === e3.lookahead)) {
                  if (t3 === l) return A;
                  break;
                }
                if (e3.match_length = 0, r3 = u._tr_tally(e3, 0, e3.window[e3.strstart]), e3.lookahead--, e3.strstart++, r3 && (N(e3, false), 0 === e3.strm.avail_out)) return A;
              }
              return e3.insert = 0, t3 === f ? (N(e3, true), 0 === e3.strm.avail_out ? O : B) : e3.last_lit && (N(e3, false), 0 === e3.strm.avail_out) ? A : I;
            })(n2, t2) : 3 === n2.strategy ? (function(e3, t3) {
              for (var r3, n3, i3, s3, a3 = e3.window; ; ) {
                if (e3.lookahead <= S) {
                  if (j(e3), e3.lookahead <= S && t3 === l) return A;
                  if (0 === e3.lookahead) break;
                }
                if (e3.match_length = 0, e3.lookahead >= x && 0 < e3.strstart && (n3 = a3[i3 = e3.strstart - 1]) === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3]) {
                  s3 = e3.strstart + S;
                  do {
                  } while (n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && i3 < s3);
                  e3.match_length = S - (s3 - i3), e3.match_length > e3.lookahead && (e3.match_length = e3.lookahead);
                }
                if (e3.match_length >= x ? (r3 = u._tr_tally(e3, 1, e3.match_length - x), e3.lookahead -= e3.match_length, e3.strstart += e3.match_length, e3.match_length = 0) : (r3 = u._tr_tally(e3, 0, e3.window[e3.strstart]), e3.lookahead--, e3.strstart++), r3 && (N(e3, false), 0 === e3.strm.avail_out)) return A;
              }
              return e3.insert = 0, t3 === f ? (N(e3, true), 0 === e3.strm.avail_out ? O : B) : e3.last_lit && (N(e3, false), 0 === e3.strm.avail_out) ? A : I;
            })(n2, t2) : h[n2.level].func(n2, t2);
            if (o2 !== O && o2 !== B || (n2.status = 666), o2 === A || o2 === O) return 0 === e2.avail_out && (n2.last_flush = -1), m;
            if (o2 === I && (1 === t2 ? u._tr_align(n2) : 5 !== t2 && (u._tr_stored_block(n2, 0, 0, false), 3 === t2 && (D(n2.head), 0 === n2.lookahead && (n2.strstart = 0, n2.block_start = 0, n2.insert = 0))), F(e2), 0 === e2.avail_out)) return n2.last_flush = -1, m;
          }
          return t2 !== f ? m : n2.wrap <= 0 ? 1 : (2 === n2.wrap ? (U(n2, 255 & e2.adler), U(n2, e2.adler >> 8 & 255), U(n2, e2.adler >> 16 & 255), U(n2, e2.adler >> 24 & 255), U(n2, 255 & e2.total_in), U(n2, e2.total_in >> 8 & 255), U(n2, e2.total_in >> 16 & 255), U(n2, e2.total_in >> 24 & 255)) : (P(n2, e2.adler >>> 16), P(n2, 65535 & e2.adler)), F(e2), 0 < n2.wrap && (n2.wrap = -n2.wrap), 0 !== n2.pending ? m : 1);
        }, r.deflateEnd = function(e2) {
          var t2;
          return e2 && e2.state ? (t2 = e2.state.status) !== C && 69 !== t2 && 73 !== t2 && 91 !== t2 && 103 !== t2 && t2 !== E && 666 !== t2 ? R(e2, _) : (e2.state = null, t2 === E ? R(e2, -3) : m) : _;
        }, r.deflateSetDictionary = function(e2, t2) {
          var r2, n2, i2, s2, a2, o2, h2, u2, l2 = t2.length;
          if (!e2 || !e2.state) return _;
          if (2 === (s2 = (r2 = e2.state).wrap) || 1 === s2 && r2.status !== C || r2.lookahead) return _;
          for (1 === s2 && (e2.adler = d(e2.adler, t2, l2, 0)), r2.wrap = 0, l2 >= r2.w_size && (0 === s2 && (D(r2.head), r2.strstart = 0, r2.block_start = 0, r2.insert = 0), u2 = new c.Buf8(r2.w_size), c.arraySet(u2, t2, l2 - r2.w_size, r2.w_size, 0), t2 = u2, l2 = r2.w_size), a2 = e2.avail_in, o2 = e2.next_in, h2 = e2.input, e2.avail_in = l2, e2.next_in = 0, e2.input = t2, j(r2); r2.lookahead >= x; ) {
            for (n2 = r2.strstart, i2 = r2.lookahead - (x - 1); r2.ins_h = (r2.ins_h << r2.hash_shift ^ r2.window[n2 + x - 1]) & r2.hash_mask, r2.prev[n2 & r2.w_mask] = r2.head[r2.ins_h], r2.head[r2.ins_h] = n2, n2++, --i2; ) ;
            r2.strstart = n2, r2.lookahead = x - 1, j(r2);
          }
          return r2.strstart += r2.lookahead, r2.block_start = r2.strstart, r2.insert = r2.lookahead, r2.lookahead = 0, r2.match_length = r2.prev_length = x - 1, r2.match_available = 0, e2.next_in = o2, e2.input = h2, e2.avail_in = a2, r2.wrap = s2, m;
        }, r.deflateInfo = "pako deflate (from Nodeca project)";
      }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 }], 47: [function(e, t, r) {
        "use strict";
        t.exports = function() {
          this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = false;
        };
      }, {}], 48: [function(e, t, r) {
        "use strict";
        t.exports = function(e2, t2) {
          var r2, n, i, s, a, o, h, u, l, f, c, d, p, m, _, g, b, v, y, w, k, x, S, z, C;
          r2 = e2.state, n = e2.next_in, z = e2.input, i = n + (e2.avail_in - 5), s = e2.next_out, C = e2.output, a = s - (t2 - e2.avail_out), o = s + (e2.avail_out - 257), h = r2.dmax, u = r2.wsize, l = r2.whave, f = r2.wnext, c = r2.window, d = r2.hold, p = r2.bits, m = r2.lencode, _ = r2.distcode, g = (1 << r2.lenbits) - 1, b = (1 << r2.distbits) - 1;
          e: do {
            p < 15 && (d += z[n++] << p, p += 8, d += z[n++] << p, p += 8), v = m[d & g];
            t: for (; ; ) {
              if (d >>>= y = v >>> 24, p -= y, 0 === (y = v >>> 16 & 255)) C[s++] = 65535 & v;
              else {
                if (!(16 & y)) {
                  if (0 == (64 & y)) {
                    v = m[(65535 & v) + (d & (1 << y) - 1)];
                    continue t;
                  }
                  if (32 & y) {
                    r2.mode = 12;
                    break e;
                  }
                  e2.msg = "invalid literal/length code", r2.mode = 30;
                  break e;
                }
                w = 65535 & v, (y &= 15) && (p < y && (d += z[n++] << p, p += 8), w += d & (1 << y) - 1, d >>>= y, p -= y), p < 15 && (d += z[n++] << p, p += 8, d += z[n++] << p, p += 8), v = _[d & b];
                r: for (; ; ) {
                  if (d >>>= y = v >>> 24, p -= y, !(16 & (y = v >>> 16 & 255))) {
                    if (0 == (64 & y)) {
                      v = _[(65535 & v) + (d & (1 << y) - 1)];
                      continue r;
                    }
                    e2.msg = "invalid distance code", r2.mode = 30;
                    break e;
                  }
                  if (k = 65535 & v, p < (y &= 15) && (d += z[n++] << p, (p += 8) < y && (d += z[n++] << p, p += 8)), h < (k += d & (1 << y) - 1)) {
                    e2.msg = "invalid distance too far back", r2.mode = 30;
                    break e;
                  }
                  if (d >>>= y, p -= y, (y = s - a) < k) {
                    if (l < (y = k - y) && r2.sane) {
                      e2.msg = "invalid distance too far back", r2.mode = 30;
                      break e;
                    }
                    if (S = c, (x = 0) === f) {
                      if (x += u - y, y < w) {
                        for (w -= y; C[s++] = c[x++], --y; ) ;
                        x = s - k, S = C;
                      }
                    } else if (f < y) {
                      if (x += u + f - y, (y -= f) < w) {
                        for (w -= y; C[s++] = c[x++], --y; ) ;
                        if (x = 0, f < w) {
                          for (w -= y = f; C[s++] = c[x++], --y; ) ;
                          x = s - k, S = C;
                        }
                      }
                    } else if (x += f - y, y < w) {
                      for (w -= y; C[s++] = c[x++], --y; ) ;
                      x = s - k, S = C;
                    }
                    for (; 2 < w; ) C[s++] = S[x++], C[s++] = S[x++], C[s++] = S[x++], w -= 3;
                    w && (C[s++] = S[x++], 1 < w && (C[s++] = S[x++]));
                  } else {
                    for (x = s - k; C[s++] = C[x++], C[s++] = C[x++], C[s++] = C[x++], 2 < (w -= 3); ) ;
                    w && (C[s++] = C[x++], 1 < w && (C[s++] = C[x++]));
                  }
                  break;
                }
              }
              break;
            }
          } while (n < i && s < o);
          n -= w = p >> 3, d &= (1 << (p -= w << 3)) - 1, e2.next_in = n, e2.next_out = s, e2.avail_in = n < i ? i - n + 5 : 5 - (n - i), e2.avail_out = s < o ? o - s + 257 : 257 - (s - o), r2.hold = d, r2.bits = p;
        };
      }, {}], 49: [function(e, t, r) {
        "use strict";
        var I = e("../utils/common"), O = e("./adler32"), B = e("./crc32"), R = e("./inffast"), T = e("./inftrees"), D = 1, F = 2, N = 0, U = -2, P = 1, n = 852, i = 592;
        function L(e2) {
          return (e2 >>> 24 & 255) + (e2 >>> 8 & 65280) + ((65280 & e2) << 8) + ((255 & e2) << 24);
        }
        function s() {
          this.mode = 0, this.last = false, this.wrap = 0, this.havedict = false, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new I.Buf16(320), this.work = new I.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
        }
        function a(e2) {
          var t2;
          return e2 && e2.state ? (t2 = e2.state, e2.total_in = e2.total_out = t2.total = 0, e2.msg = "", t2.wrap && (e2.adler = 1 & t2.wrap), t2.mode = P, t2.last = 0, t2.havedict = 0, t2.dmax = 32768, t2.head = null, t2.hold = 0, t2.bits = 0, t2.lencode = t2.lendyn = new I.Buf32(n), t2.distcode = t2.distdyn = new I.Buf32(i), t2.sane = 1, t2.back = -1, N) : U;
        }
        function o(e2) {
          var t2;
          return e2 && e2.state ? ((t2 = e2.state).wsize = 0, t2.whave = 0, t2.wnext = 0, a(e2)) : U;
        }
        function h(e2, t2) {
          var r2, n2;
          return e2 && e2.state ? (n2 = e2.state, t2 < 0 ? (r2 = 0, t2 = -t2) : (r2 = 1 + (t2 >> 4), t2 < 48 && (t2 &= 15)), t2 && (t2 < 8 || 15 < t2) ? U : (null !== n2.window && n2.wbits !== t2 && (n2.window = null), n2.wrap = r2, n2.wbits = t2, o(e2))) : U;
        }
        function u(e2, t2) {
          var r2, n2;
          return e2 ? (n2 = new s(), (e2.state = n2).window = null, (r2 = h(e2, t2)) !== N && (e2.state = null), r2) : U;
        }
        var l, f, c = true;
        function j(e2) {
          if (c) {
            var t2;
            for (l = new I.Buf32(512), f = new I.Buf32(32), t2 = 0; t2 < 144; ) e2.lens[t2++] = 8;
            for (; t2 < 256; ) e2.lens[t2++] = 9;
            for (; t2 < 280; ) e2.lens[t2++] = 7;
            for (; t2 < 288; ) e2.lens[t2++] = 8;
            for (T(D, e2.lens, 0, 288, l, 0, e2.work, { bits: 9 }), t2 = 0; t2 < 32; ) e2.lens[t2++] = 5;
            T(F, e2.lens, 0, 32, f, 0, e2.work, { bits: 5 }), c = false;
          }
          e2.lencode = l, e2.lenbits = 9, e2.distcode = f, e2.distbits = 5;
        }
        function Z(e2, t2, r2, n2) {
          var i2, s2 = e2.state;
          return null === s2.window && (s2.wsize = 1 << s2.wbits, s2.wnext = 0, s2.whave = 0, s2.window = new I.Buf8(s2.wsize)), n2 >= s2.wsize ? (I.arraySet(s2.window, t2, r2 - s2.wsize, s2.wsize, 0), s2.wnext = 0, s2.whave = s2.wsize) : (n2 < (i2 = s2.wsize - s2.wnext) && (i2 = n2), I.arraySet(s2.window, t2, r2 - n2, i2, s2.wnext), (n2 -= i2) ? (I.arraySet(s2.window, t2, r2 - n2, n2, 0), s2.wnext = n2, s2.whave = s2.wsize) : (s2.wnext += i2, s2.wnext === s2.wsize && (s2.wnext = 0), s2.whave < s2.wsize && (s2.whave += i2))), 0;
        }
        r.inflateReset = o, r.inflateReset2 = h, r.inflateResetKeep = a, r.inflateInit = function(e2) {
          return u(e2, 15);
        }, r.inflateInit2 = u, r.inflate = function(e2, t2) {
          var r2, n2, i2, s2, a2, o2, h2, u2, l2, f2, c2, d, p, m, _, g, b, v, y, w, k, x, S, z, C = 0, E = new I.Buf8(4), A = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
          if (!e2 || !e2.state || !e2.output || !e2.input && 0 !== e2.avail_in) return U;
          12 === (r2 = e2.state).mode && (r2.mode = 13), a2 = e2.next_out, i2 = e2.output, h2 = e2.avail_out, s2 = e2.next_in, n2 = e2.input, o2 = e2.avail_in, u2 = r2.hold, l2 = r2.bits, f2 = o2, c2 = h2, x = N;
          e: for (; ; ) switch (r2.mode) {
            case P:
              if (0 === r2.wrap) {
                r2.mode = 13;
                break;
              }
              for (; l2 < 16; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (2 & r2.wrap && 35615 === u2) {
                E[r2.check = 0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0), l2 = u2 = 0, r2.mode = 2;
                break;
              }
              if (r2.flags = 0, r2.head && (r2.head.done = false), !(1 & r2.wrap) || (((255 & u2) << 8) + (u2 >> 8)) % 31) {
                e2.msg = "incorrect header check", r2.mode = 30;
                break;
              }
              if (8 != (15 & u2)) {
                e2.msg = "unknown compression method", r2.mode = 30;
                break;
              }
              if (l2 -= 4, k = 8 + (15 & (u2 >>>= 4)), 0 === r2.wbits) r2.wbits = k;
              else if (k > r2.wbits) {
                e2.msg = "invalid window size", r2.mode = 30;
                break;
              }
              r2.dmax = 1 << k, e2.adler = r2.check = 1, r2.mode = 512 & u2 ? 10 : 12, l2 = u2 = 0;
              break;
            case 2:
              for (; l2 < 16; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (r2.flags = u2, 8 != (255 & r2.flags)) {
                e2.msg = "unknown compression method", r2.mode = 30;
                break;
              }
              if (57344 & r2.flags) {
                e2.msg = "unknown header flags set", r2.mode = 30;
                break;
              }
              r2.head && (r2.head.text = u2 >> 8 & 1), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0, r2.mode = 3;
            case 3:
              for (; l2 < 32; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              r2.head && (r2.head.time = u2), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, E[2] = u2 >>> 16 & 255, E[3] = u2 >>> 24 & 255, r2.check = B(r2.check, E, 4, 0)), l2 = u2 = 0, r2.mode = 4;
            case 4:
              for (; l2 < 16; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              r2.head && (r2.head.xflags = 255 & u2, r2.head.os = u2 >> 8), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0, r2.mode = 5;
            case 5:
              if (1024 & r2.flags) {
                for (; l2 < 16; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.length = u2, r2.head && (r2.head.extra_len = u2), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0;
              } else r2.head && (r2.head.extra = null);
              r2.mode = 6;
            case 6:
              if (1024 & r2.flags && (o2 < (d = r2.length) && (d = o2), d && (r2.head && (k = r2.head.extra_len - r2.length, r2.head.extra || (r2.head.extra = new Array(r2.head.extra_len)), I.arraySet(r2.head.extra, n2, s2, d, k)), 512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, r2.length -= d), r2.length)) break e;
              r2.length = 0, r2.mode = 7;
            case 7:
              if (2048 & r2.flags) {
                if (0 === o2) break e;
                for (d = 0; k = n2[s2 + d++], r2.head && k && r2.length < 65536 && (r2.head.name += String.fromCharCode(k)), k && d < o2; ) ;
                if (512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, k) break e;
              } else r2.head && (r2.head.name = null);
              r2.length = 0, r2.mode = 8;
            case 8:
              if (4096 & r2.flags) {
                if (0 === o2) break e;
                for (d = 0; k = n2[s2 + d++], r2.head && k && r2.length < 65536 && (r2.head.comment += String.fromCharCode(k)), k && d < o2; ) ;
                if (512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, k) break e;
              } else r2.head && (r2.head.comment = null);
              r2.mode = 9;
            case 9:
              if (512 & r2.flags) {
                for (; l2 < 16; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (u2 !== (65535 & r2.check)) {
                  e2.msg = "header crc mismatch", r2.mode = 30;
                  break;
                }
                l2 = u2 = 0;
              }
              r2.head && (r2.head.hcrc = r2.flags >> 9 & 1, r2.head.done = true), e2.adler = r2.check = 0, r2.mode = 12;
              break;
            case 10:
              for (; l2 < 32; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              e2.adler = r2.check = L(u2), l2 = u2 = 0, r2.mode = 11;
            case 11:
              if (0 === r2.havedict) return e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, 2;
              e2.adler = r2.check = 1, r2.mode = 12;
            case 12:
              if (5 === t2 || 6 === t2) break e;
            case 13:
              if (r2.last) {
                u2 >>>= 7 & l2, l2 -= 7 & l2, r2.mode = 27;
                break;
              }
              for (; l2 < 3; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              switch (r2.last = 1 & u2, l2 -= 1, 3 & (u2 >>>= 1)) {
                case 0:
                  r2.mode = 14;
                  break;
                case 1:
                  if (j(r2), r2.mode = 20, 6 !== t2) break;
                  u2 >>>= 2, l2 -= 2;
                  break e;
                case 2:
                  r2.mode = 17;
                  break;
                case 3:
                  e2.msg = "invalid block type", r2.mode = 30;
              }
              u2 >>>= 2, l2 -= 2;
              break;
            case 14:
              for (u2 >>>= 7 & l2, l2 -= 7 & l2; l2 < 32; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if ((65535 & u2) != (u2 >>> 16 ^ 65535)) {
                e2.msg = "invalid stored block lengths", r2.mode = 30;
                break;
              }
              if (r2.length = 65535 & u2, l2 = u2 = 0, r2.mode = 15, 6 === t2) break e;
            case 15:
              r2.mode = 16;
            case 16:
              if (d = r2.length) {
                if (o2 < d && (d = o2), h2 < d && (d = h2), 0 === d) break e;
                I.arraySet(i2, n2, s2, d, a2), o2 -= d, s2 += d, h2 -= d, a2 += d, r2.length -= d;
                break;
              }
              r2.mode = 12;
              break;
            case 17:
              for (; l2 < 14; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (r2.nlen = 257 + (31 & u2), u2 >>>= 5, l2 -= 5, r2.ndist = 1 + (31 & u2), u2 >>>= 5, l2 -= 5, r2.ncode = 4 + (15 & u2), u2 >>>= 4, l2 -= 4, 286 < r2.nlen || 30 < r2.ndist) {
                e2.msg = "too many length or distance symbols", r2.mode = 30;
                break;
              }
              r2.have = 0, r2.mode = 18;
            case 18:
              for (; r2.have < r2.ncode; ) {
                for (; l2 < 3; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.lens[A[r2.have++]] = 7 & u2, u2 >>>= 3, l2 -= 3;
              }
              for (; r2.have < 19; ) r2.lens[A[r2.have++]] = 0;
              if (r2.lencode = r2.lendyn, r2.lenbits = 7, S = { bits: r2.lenbits }, x = T(0, r2.lens, 0, 19, r2.lencode, 0, r2.work, S), r2.lenbits = S.bits, x) {
                e2.msg = "invalid code lengths set", r2.mode = 30;
                break;
              }
              r2.have = 0, r2.mode = 19;
            case 19:
              for (; r2.have < r2.nlen + r2.ndist; ) {
                for (; g = (C = r2.lencode[u2 & (1 << r2.lenbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (b < 16) u2 >>>= _, l2 -= _, r2.lens[r2.have++] = b;
                else {
                  if (16 === b) {
                    for (z = _ + 2; l2 < z; ) {
                      if (0 === o2) break e;
                      o2--, u2 += n2[s2++] << l2, l2 += 8;
                    }
                    if (u2 >>>= _, l2 -= _, 0 === r2.have) {
                      e2.msg = "invalid bit length repeat", r2.mode = 30;
                      break;
                    }
                    k = r2.lens[r2.have - 1], d = 3 + (3 & u2), u2 >>>= 2, l2 -= 2;
                  } else if (17 === b) {
                    for (z = _ + 3; l2 < z; ) {
                      if (0 === o2) break e;
                      o2--, u2 += n2[s2++] << l2, l2 += 8;
                    }
                    l2 -= _, k = 0, d = 3 + (7 & (u2 >>>= _)), u2 >>>= 3, l2 -= 3;
                  } else {
                    for (z = _ + 7; l2 < z; ) {
                      if (0 === o2) break e;
                      o2--, u2 += n2[s2++] << l2, l2 += 8;
                    }
                    l2 -= _, k = 0, d = 11 + (127 & (u2 >>>= _)), u2 >>>= 7, l2 -= 7;
                  }
                  if (r2.have + d > r2.nlen + r2.ndist) {
                    e2.msg = "invalid bit length repeat", r2.mode = 30;
                    break;
                  }
                  for (; d--; ) r2.lens[r2.have++] = k;
                }
              }
              if (30 === r2.mode) break;
              if (0 === r2.lens[256]) {
                e2.msg = "invalid code -- missing end-of-block", r2.mode = 30;
                break;
              }
              if (r2.lenbits = 9, S = { bits: r2.lenbits }, x = T(D, r2.lens, 0, r2.nlen, r2.lencode, 0, r2.work, S), r2.lenbits = S.bits, x) {
                e2.msg = "invalid literal/lengths set", r2.mode = 30;
                break;
              }
              if (r2.distbits = 6, r2.distcode = r2.distdyn, S = { bits: r2.distbits }, x = T(F, r2.lens, r2.nlen, r2.ndist, r2.distcode, 0, r2.work, S), r2.distbits = S.bits, x) {
                e2.msg = "invalid distances set", r2.mode = 30;
                break;
              }
              if (r2.mode = 20, 6 === t2) break e;
            case 20:
              r2.mode = 21;
            case 21:
              if (6 <= o2 && 258 <= h2) {
                e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, R(e2, c2), a2 = e2.next_out, i2 = e2.output, h2 = e2.avail_out, s2 = e2.next_in, n2 = e2.input, o2 = e2.avail_in, u2 = r2.hold, l2 = r2.bits, 12 === r2.mode && (r2.back = -1);
                break;
              }
              for (r2.back = 0; g = (C = r2.lencode[u2 & (1 << r2.lenbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (g && 0 == (240 & g)) {
                for (v = _, y = g, w = b; g = (C = r2.lencode[w + ((u2 & (1 << v + y) - 1) >> v)]) >>> 16 & 255, b = 65535 & C, !(v + (_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                u2 >>>= v, l2 -= v, r2.back += v;
              }
              if (u2 >>>= _, l2 -= _, r2.back += _, r2.length = b, 0 === g) {
                r2.mode = 26;
                break;
              }
              if (32 & g) {
                r2.back = -1, r2.mode = 12;
                break;
              }
              if (64 & g) {
                e2.msg = "invalid literal/length code", r2.mode = 30;
                break;
              }
              r2.extra = 15 & g, r2.mode = 22;
            case 22:
              if (r2.extra) {
                for (z = r2.extra; l2 < z; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.length += u2 & (1 << r2.extra) - 1, u2 >>>= r2.extra, l2 -= r2.extra, r2.back += r2.extra;
              }
              r2.was = r2.length, r2.mode = 23;
            case 23:
              for (; g = (C = r2.distcode[u2 & (1 << r2.distbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (0 == (240 & g)) {
                for (v = _, y = g, w = b; g = (C = r2.distcode[w + ((u2 & (1 << v + y) - 1) >> v)]) >>> 16 & 255, b = 65535 & C, !(v + (_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                u2 >>>= v, l2 -= v, r2.back += v;
              }
              if (u2 >>>= _, l2 -= _, r2.back += _, 64 & g) {
                e2.msg = "invalid distance code", r2.mode = 30;
                break;
              }
              r2.offset = b, r2.extra = 15 & g, r2.mode = 24;
            case 24:
              if (r2.extra) {
                for (z = r2.extra; l2 < z; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.offset += u2 & (1 << r2.extra) - 1, u2 >>>= r2.extra, l2 -= r2.extra, r2.back += r2.extra;
              }
              if (r2.offset > r2.dmax) {
                e2.msg = "invalid distance too far back", r2.mode = 30;
                break;
              }
              r2.mode = 25;
            case 25:
              if (0 === h2) break e;
              if (d = c2 - h2, r2.offset > d) {
                if ((d = r2.offset - d) > r2.whave && r2.sane) {
                  e2.msg = "invalid distance too far back", r2.mode = 30;
                  break;
                }
                p = d > r2.wnext ? (d -= r2.wnext, r2.wsize - d) : r2.wnext - d, d > r2.length && (d = r2.length), m = r2.window;
              } else m = i2, p = a2 - r2.offset, d = r2.length;
              for (h2 < d && (d = h2), h2 -= d, r2.length -= d; i2[a2++] = m[p++], --d; ) ;
              0 === r2.length && (r2.mode = 21);
              break;
            case 26:
              if (0 === h2) break e;
              i2[a2++] = r2.length, h2--, r2.mode = 21;
              break;
            case 27:
              if (r2.wrap) {
                for (; l2 < 32; ) {
                  if (0 === o2) break e;
                  o2--, u2 |= n2[s2++] << l2, l2 += 8;
                }
                if (c2 -= h2, e2.total_out += c2, r2.total += c2, c2 && (e2.adler = r2.check = r2.flags ? B(r2.check, i2, c2, a2 - c2) : O(r2.check, i2, c2, a2 - c2)), c2 = h2, (r2.flags ? u2 : L(u2)) !== r2.check) {
                  e2.msg = "incorrect data check", r2.mode = 30;
                  break;
                }
                l2 = u2 = 0;
              }
              r2.mode = 28;
            case 28:
              if (r2.wrap && r2.flags) {
                for (; l2 < 32; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (u2 !== (4294967295 & r2.total)) {
                  e2.msg = "incorrect length check", r2.mode = 30;
                  break;
                }
                l2 = u2 = 0;
              }
              r2.mode = 29;
            case 29:
              x = 1;
              break e;
            case 30:
              x = -3;
              break e;
            case 31:
              return -4;
            case 32:
            default:
              return U;
          }
          return e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, (r2.wsize || c2 !== e2.avail_out && r2.mode < 30 && (r2.mode < 27 || 4 !== t2)) && Z(e2, e2.output, e2.next_out, c2 - e2.avail_out) ? (r2.mode = 31, -4) : (f2 -= e2.avail_in, c2 -= e2.avail_out, e2.total_in += f2, e2.total_out += c2, r2.total += c2, r2.wrap && c2 && (e2.adler = r2.check = r2.flags ? B(r2.check, i2, c2, e2.next_out - c2) : O(r2.check, i2, c2, e2.next_out - c2)), e2.data_type = r2.bits + (r2.last ? 64 : 0) + (12 === r2.mode ? 128 : 0) + (20 === r2.mode || 15 === r2.mode ? 256 : 0), (0 == f2 && 0 === c2 || 4 === t2) && x === N && (x = -5), x);
        }, r.inflateEnd = function(e2) {
          if (!e2 || !e2.state) return U;
          var t2 = e2.state;
          return t2.window && (t2.window = null), e2.state = null, N;
        }, r.inflateGetHeader = function(e2, t2) {
          var r2;
          return e2 && e2.state ? 0 == (2 & (r2 = e2.state).wrap) ? U : ((r2.head = t2).done = false, N) : U;
        }, r.inflateSetDictionary = function(e2, t2) {
          var r2, n2 = t2.length;
          return e2 && e2.state ? 0 !== (r2 = e2.state).wrap && 11 !== r2.mode ? U : 11 === r2.mode && O(1, t2, n2, 0) !== r2.check ? -3 : Z(e2, t2, n2, n2) ? (r2.mode = 31, -4) : (r2.havedict = 1, N) : U;
        }, r.inflateInfo = "pako inflate (from Nodeca project)";
      }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 }], 50: [function(e, t, r) {
        "use strict";
        var D = e("../utils/common"), F = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0], N = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78], U = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0], P = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
        t.exports = function(e2, t2, r2, n, i, s, a, o) {
          var h, u, l, f, c, d, p, m, _, g = o.bits, b = 0, v = 0, y = 0, w = 0, k = 0, x = 0, S = 0, z = 0, C = 0, E = 0, A = null, I = 0, O = new D.Buf16(16), B = new D.Buf16(16), R = null, T = 0;
          for (b = 0; b <= 15; b++) O[b] = 0;
          for (v = 0; v < n; v++) O[t2[r2 + v]]++;
          for (k = g, w = 15; 1 <= w && 0 === O[w]; w--) ;
          if (w < k && (k = w), 0 === w) return i[s++] = 20971520, i[s++] = 20971520, o.bits = 1, 0;
          for (y = 1; y < w && 0 === O[y]; y++) ;
          for (k < y && (k = y), b = z = 1; b <= 15; b++) if (z <<= 1, (z -= O[b]) < 0) return -1;
          if (0 < z && (0 === e2 || 1 !== w)) return -1;
          for (B[1] = 0, b = 1; b < 15; b++) B[b + 1] = B[b] + O[b];
          for (v = 0; v < n; v++) 0 !== t2[r2 + v] && (a[B[t2[r2 + v]]++] = v);
          if (d = 0 === e2 ? (A = R = a, 19) : 1 === e2 ? (A = F, I -= 257, R = N, T -= 257, 256) : (A = U, R = P, -1), b = y, c = s, S = v = E = 0, l = -1, f = (C = 1 << (x = k)) - 1, 1 === e2 && 852 < C || 2 === e2 && 592 < C) return 1;
          for (; ; ) {
            for (p = b - S, _ = a[v] < d ? (m = 0, a[v]) : a[v] > d ? (m = R[T + a[v]], A[I + a[v]]) : (m = 96, 0), h = 1 << b - S, y = u = 1 << x; i[c + (E >> S) + (u -= h)] = p << 24 | m << 16 | _ | 0, 0 !== u; ) ;
            for (h = 1 << b - 1; E & h; ) h >>= 1;
            if (0 !== h ? (E &= h - 1, E += h) : E = 0, v++, 0 == --O[b]) {
              if (b === w) break;
              b = t2[r2 + a[v]];
            }
            if (k < b && (E & f) !== l) {
              for (0 === S && (S = k), c += y, z = 1 << (x = b - S); x + S < w && !((z -= O[x + S]) <= 0); ) x++, z <<= 1;
              if (C += 1 << x, 1 === e2 && 852 < C || 2 === e2 && 592 < C) return 1;
              i[l = E & f] = k << 24 | x << 16 | c - s | 0;
            }
          }
          return 0 !== E && (i[c + E] = b - S << 24 | 64 << 16 | 0), o.bits = k, 0;
        };
      }, { "../utils/common": 41 }], 51: [function(e, t, r) {
        "use strict";
        t.exports = { 2: "need dictionary", 1: "stream end", 0: "", "-1": "file error", "-2": "stream error", "-3": "data error", "-4": "insufficient memory", "-5": "buffer error", "-6": "incompatible version" };
      }, {}], 52: [function(e, t, r) {
        "use strict";
        var i = e("../utils/common"), o = 0, h = 1;
        function n(e2) {
          for (var t2 = e2.length; 0 <= --t2; ) e2[t2] = 0;
        }
        var s = 0, a = 29, u = 256, l = u + 1 + a, f = 30, c = 19, _ = 2 * l + 1, g = 15, d = 16, p = 7, m = 256, b = 16, v = 17, y = 18, w = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], k = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], x = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7], S = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], z = new Array(2 * (l + 2));
        n(z);
        var C = new Array(2 * f);
        n(C);
        var E = new Array(512);
        n(E);
        var A = new Array(256);
        n(A);
        var I = new Array(a);
        n(I);
        var O, B, R, T = new Array(f);
        function D(e2, t2, r2, n2, i2) {
          this.static_tree = e2, this.extra_bits = t2, this.extra_base = r2, this.elems = n2, this.max_length = i2, this.has_stree = e2 && e2.length;
        }
        function F(e2, t2) {
          this.dyn_tree = e2, this.max_code = 0, this.stat_desc = t2;
        }
        function N(e2) {
          return e2 < 256 ? E[e2] : E[256 + (e2 >>> 7)];
        }
        function U(e2, t2) {
          e2.pending_buf[e2.pending++] = 255 & t2, e2.pending_buf[e2.pending++] = t2 >>> 8 & 255;
        }
        function P(e2, t2, r2) {
          e2.bi_valid > d - r2 ? (e2.bi_buf |= t2 << e2.bi_valid & 65535, U(e2, e2.bi_buf), e2.bi_buf = t2 >> d - e2.bi_valid, e2.bi_valid += r2 - d) : (e2.bi_buf |= t2 << e2.bi_valid & 65535, e2.bi_valid += r2);
        }
        function L(e2, t2, r2) {
          P(e2, r2[2 * t2], r2[2 * t2 + 1]);
        }
        function j(e2, t2) {
          for (var r2 = 0; r2 |= 1 & e2, e2 >>>= 1, r2 <<= 1, 0 < --t2; ) ;
          return r2 >>> 1;
        }
        function Z(e2, t2, r2) {
          var n2, i2, s2 = new Array(g + 1), a2 = 0;
          for (n2 = 1; n2 <= g; n2++) s2[n2] = a2 = a2 + r2[n2 - 1] << 1;
          for (i2 = 0; i2 <= t2; i2++) {
            var o2 = e2[2 * i2 + 1];
            0 !== o2 && (e2[2 * i2] = j(s2[o2]++, o2));
          }
        }
        function W(e2) {
          var t2;
          for (t2 = 0; t2 < l; t2++) e2.dyn_ltree[2 * t2] = 0;
          for (t2 = 0; t2 < f; t2++) e2.dyn_dtree[2 * t2] = 0;
          for (t2 = 0; t2 < c; t2++) e2.bl_tree[2 * t2] = 0;
          e2.dyn_ltree[2 * m] = 1, e2.opt_len = e2.static_len = 0, e2.last_lit = e2.matches = 0;
        }
        function M(e2) {
          8 < e2.bi_valid ? U(e2, e2.bi_buf) : 0 < e2.bi_valid && (e2.pending_buf[e2.pending++] = e2.bi_buf), e2.bi_buf = 0, e2.bi_valid = 0;
        }
        function H(e2, t2, r2, n2) {
          var i2 = 2 * t2, s2 = 2 * r2;
          return e2[i2] < e2[s2] || e2[i2] === e2[s2] && n2[t2] <= n2[r2];
        }
        function G(e2, t2, r2) {
          for (var n2 = e2.heap[r2], i2 = r2 << 1; i2 <= e2.heap_len && (i2 < e2.heap_len && H(t2, e2.heap[i2 + 1], e2.heap[i2], e2.depth) && i2++, !H(t2, n2, e2.heap[i2], e2.depth)); ) e2.heap[r2] = e2.heap[i2], r2 = i2, i2 <<= 1;
          e2.heap[r2] = n2;
        }
        function K(e2, t2, r2) {
          var n2, i2, s2, a2, o2 = 0;
          if (0 !== e2.last_lit) for (; n2 = e2.pending_buf[e2.d_buf + 2 * o2] << 8 | e2.pending_buf[e2.d_buf + 2 * o2 + 1], i2 = e2.pending_buf[e2.l_buf + o2], o2++, 0 === n2 ? L(e2, i2, t2) : (L(e2, (s2 = A[i2]) + u + 1, t2), 0 !== (a2 = w[s2]) && P(e2, i2 -= I[s2], a2), L(e2, s2 = N(--n2), r2), 0 !== (a2 = k[s2]) && P(e2, n2 -= T[s2], a2)), o2 < e2.last_lit; ) ;
          L(e2, m, t2);
        }
        function Y(e2, t2) {
          var r2, n2, i2, s2 = t2.dyn_tree, a2 = t2.stat_desc.static_tree, o2 = t2.stat_desc.has_stree, h2 = t2.stat_desc.elems, u2 = -1;
          for (e2.heap_len = 0, e2.heap_max = _, r2 = 0; r2 < h2; r2++) 0 !== s2[2 * r2] ? (e2.heap[++e2.heap_len] = u2 = r2, e2.depth[r2] = 0) : s2[2 * r2 + 1] = 0;
          for (; e2.heap_len < 2; ) s2[2 * (i2 = e2.heap[++e2.heap_len] = u2 < 2 ? ++u2 : 0)] = 1, e2.depth[i2] = 0, e2.opt_len--, o2 && (e2.static_len -= a2[2 * i2 + 1]);
          for (t2.max_code = u2, r2 = e2.heap_len >> 1; 1 <= r2; r2--) G(e2, s2, r2);
          for (i2 = h2; r2 = e2.heap[1], e2.heap[1] = e2.heap[e2.heap_len--], G(e2, s2, 1), n2 = e2.heap[1], e2.heap[--e2.heap_max] = r2, e2.heap[--e2.heap_max] = n2, s2[2 * i2] = s2[2 * r2] + s2[2 * n2], e2.depth[i2] = (e2.depth[r2] >= e2.depth[n2] ? e2.depth[r2] : e2.depth[n2]) + 1, s2[2 * r2 + 1] = s2[2 * n2 + 1] = i2, e2.heap[1] = i2++, G(e2, s2, 1), 2 <= e2.heap_len; ) ;
          e2.heap[--e2.heap_max] = e2.heap[1], (function(e3, t3) {
            var r3, n3, i3, s3, a3, o3, h3 = t3.dyn_tree, u3 = t3.max_code, l2 = t3.stat_desc.static_tree, f2 = t3.stat_desc.has_stree, c2 = t3.stat_desc.extra_bits, d2 = t3.stat_desc.extra_base, p2 = t3.stat_desc.max_length, m2 = 0;
            for (s3 = 0; s3 <= g; s3++) e3.bl_count[s3] = 0;
            for (h3[2 * e3.heap[e3.heap_max] + 1] = 0, r3 = e3.heap_max + 1; r3 < _; r3++) p2 < (s3 = h3[2 * h3[2 * (n3 = e3.heap[r3]) + 1] + 1] + 1) && (s3 = p2, m2++), h3[2 * n3 + 1] = s3, u3 < n3 || (e3.bl_count[s3]++, a3 = 0, d2 <= n3 && (a3 = c2[n3 - d2]), o3 = h3[2 * n3], e3.opt_len += o3 * (s3 + a3), f2 && (e3.static_len += o3 * (l2[2 * n3 + 1] + a3)));
            if (0 !== m2) {
              do {
                for (s3 = p2 - 1; 0 === e3.bl_count[s3]; ) s3--;
                e3.bl_count[s3]--, e3.bl_count[s3 + 1] += 2, e3.bl_count[p2]--, m2 -= 2;
              } while (0 < m2);
              for (s3 = p2; 0 !== s3; s3--) for (n3 = e3.bl_count[s3]; 0 !== n3; ) u3 < (i3 = e3.heap[--r3]) || (h3[2 * i3 + 1] !== s3 && (e3.opt_len += (s3 - h3[2 * i3 + 1]) * h3[2 * i3], h3[2 * i3 + 1] = s3), n3--);
            }
          })(e2, t2), Z(s2, u2, e2.bl_count);
        }
        function X(e2, t2, r2) {
          var n2, i2, s2 = -1, a2 = t2[1], o2 = 0, h2 = 7, u2 = 4;
          for (0 === a2 && (h2 = 138, u2 = 3), t2[2 * (r2 + 1) + 1] = 65535, n2 = 0; n2 <= r2; n2++) i2 = a2, a2 = t2[2 * (n2 + 1) + 1], ++o2 < h2 && i2 === a2 || (o2 < u2 ? e2.bl_tree[2 * i2] += o2 : 0 !== i2 ? (i2 !== s2 && e2.bl_tree[2 * i2]++, e2.bl_tree[2 * b]++) : o2 <= 10 ? e2.bl_tree[2 * v]++ : e2.bl_tree[2 * y]++, s2 = i2, u2 = (o2 = 0) === a2 ? (h2 = 138, 3) : i2 === a2 ? (h2 = 6, 3) : (h2 = 7, 4));
        }
        function V(e2, t2, r2) {
          var n2, i2, s2 = -1, a2 = t2[1], o2 = 0, h2 = 7, u2 = 4;
          for (0 === a2 && (h2 = 138, u2 = 3), n2 = 0; n2 <= r2; n2++) if (i2 = a2, a2 = t2[2 * (n2 + 1) + 1], !(++o2 < h2 && i2 === a2)) {
            if (o2 < u2) for (; L(e2, i2, e2.bl_tree), 0 != --o2; ) ;
            else 0 !== i2 ? (i2 !== s2 && (L(e2, i2, e2.bl_tree), o2--), L(e2, b, e2.bl_tree), P(e2, o2 - 3, 2)) : o2 <= 10 ? (L(e2, v, e2.bl_tree), P(e2, o2 - 3, 3)) : (L(e2, y, e2.bl_tree), P(e2, o2 - 11, 7));
            s2 = i2, u2 = (o2 = 0) === a2 ? (h2 = 138, 3) : i2 === a2 ? (h2 = 6, 3) : (h2 = 7, 4);
          }
        }
        n(T);
        var q = false;
        function J(e2, t2, r2, n2) {
          P(e2, (s << 1) + (n2 ? 1 : 0), 3), (function(e3, t3, r3, n3) {
            M(e3), n3 && (U(e3, r3), U(e3, ~r3)), i.arraySet(e3.pending_buf, e3.window, t3, r3, e3.pending), e3.pending += r3;
          })(e2, t2, r2, true);
        }
        r._tr_init = function(e2) {
          q || ((function() {
            var e3, t2, r2, n2, i2, s2 = new Array(g + 1);
            for (n2 = r2 = 0; n2 < a - 1; n2++) for (I[n2] = r2, e3 = 0; e3 < 1 << w[n2]; e3++) A[r2++] = n2;
            for (A[r2 - 1] = n2, n2 = i2 = 0; n2 < 16; n2++) for (T[n2] = i2, e3 = 0; e3 < 1 << k[n2]; e3++) E[i2++] = n2;
            for (i2 >>= 7; n2 < f; n2++) for (T[n2] = i2 << 7, e3 = 0; e3 < 1 << k[n2] - 7; e3++) E[256 + i2++] = n2;
            for (t2 = 0; t2 <= g; t2++) s2[t2] = 0;
            for (e3 = 0; e3 <= 143; ) z[2 * e3 + 1] = 8, e3++, s2[8]++;
            for (; e3 <= 255; ) z[2 * e3 + 1] = 9, e3++, s2[9]++;
            for (; e3 <= 279; ) z[2 * e3 + 1] = 7, e3++, s2[7]++;
            for (; e3 <= 287; ) z[2 * e3 + 1] = 8, e3++, s2[8]++;
            for (Z(z, l + 1, s2), e3 = 0; e3 < f; e3++) C[2 * e3 + 1] = 5, C[2 * e3] = j(e3, 5);
            O = new D(z, w, u + 1, l, g), B = new D(C, k, 0, f, g), R = new D(new Array(0), x, 0, c, p);
          })(), q = true), e2.l_desc = new F(e2.dyn_ltree, O), e2.d_desc = new F(e2.dyn_dtree, B), e2.bl_desc = new F(e2.bl_tree, R), e2.bi_buf = 0, e2.bi_valid = 0, W(e2);
        }, r._tr_stored_block = J, r._tr_flush_block = function(e2, t2, r2, n2) {
          var i2, s2, a2 = 0;
          0 < e2.level ? (2 === e2.strm.data_type && (e2.strm.data_type = (function(e3) {
            var t3, r3 = 4093624447;
            for (t3 = 0; t3 <= 31; t3++, r3 >>>= 1) if (1 & r3 && 0 !== e3.dyn_ltree[2 * t3]) return o;
            if (0 !== e3.dyn_ltree[18] || 0 !== e3.dyn_ltree[20] || 0 !== e3.dyn_ltree[26]) return h;
            for (t3 = 32; t3 < u; t3++) if (0 !== e3.dyn_ltree[2 * t3]) return h;
            return o;
          })(e2)), Y(e2, e2.l_desc), Y(e2, e2.d_desc), a2 = (function(e3) {
            var t3;
            for (X(e3, e3.dyn_ltree, e3.l_desc.max_code), X(e3, e3.dyn_dtree, e3.d_desc.max_code), Y(e3, e3.bl_desc), t3 = c - 1; 3 <= t3 && 0 === e3.bl_tree[2 * S[t3] + 1]; t3--) ;
            return e3.opt_len += 3 * (t3 + 1) + 5 + 5 + 4, t3;
          })(e2), i2 = e2.opt_len + 3 + 7 >>> 3, (s2 = e2.static_len + 3 + 7 >>> 3) <= i2 && (i2 = s2)) : i2 = s2 = r2 + 5, r2 + 4 <= i2 && -1 !== t2 ? J(e2, t2, r2, n2) : 4 === e2.strategy || s2 === i2 ? (P(e2, 2 + (n2 ? 1 : 0), 3), K(e2, z, C)) : (P(e2, 4 + (n2 ? 1 : 0), 3), (function(e3, t3, r3, n3) {
            var i3;
            for (P(e3, t3 - 257, 5), P(e3, r3 - 1, 5), P(e3, n3 - 4, 4), i3 = 0; i3 < n3; i3++) P(e3, e3.bl_tree[2 * S[i3] + 1], 3);
            V(e3, e3.dyn_ltree, t3 - 1), V(e3, e3.dyn_dtree, r3 - 1);
          })(e2, e2.l_desc.max_code + 1, e2.d_desc.max_code + 1, a2 + 1), K(e2, e2.dyn_ltree, e2.dyn_dtree)), W(e2), n2 && M(e2);
        }, r._tr_tally = function(e2, t2, r2) {
          return e2.pending_buf[e2.d_buf + 2 * e2.last_lit] = t2 >>> 8 & 255, e2.pending_buf[e2.d_buf + 2 * e2.last_lit + 1] = 255 & t2, e2.pending_buf[e2.l_buf + e2.last_lit] = 255 & r2, e2.last_lit++, 0 === t2 ? e2.dyn_ltree[2 * r2]++ : (e2.matches++, t2--, e2.dyn_ltree[2 * (A[r2] + u + 1)]++, e2.dyn_dtree[2 * N(t2)]++), e2.last_lit === e2.lit_bufsize - 1;
        }, r._tr_align = function(e2) {
          P(e2, 2, 3), L(e2, m, z), (function(e3) {
            16 === e3.bi_valid ? (U(e3, e3.bi_buf), e3.bi_buf = 0, e3.bi_valid = 0) : 8 <= e3.bi_valid && (e3.pending_buf[e3.pending++] = 255 & e3.bi_buf, e3.bi_buf >>= 8, e3.bi_valid -= 8);
          })(e2);
        };
      }, { "../utils/common": 41 }], 53: [function(e, t, r) {
        "use strict";
        t.exports = function() {
          this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
        };
      }, {}], 54: [function(e, t, r) {
        (function(e2) {
          !(function(r2, n) {
            "use strict";
            if (!r2.setImmediate) {
              var i, s, t2, a, o = 1, h = {}, u = false, l = r2.document, e3 = Object.getPrototypeOf && Object.getPrototypeOf(r2);
              e3 = e3 && e3.setTimeout ? e3 : r2, i = "[object process]" === {}.toString.call(r2.process) ? function(e4) {
                process.nextTick(function() {
                  c(e4);
                });
              } : (function() {
                if (r2.postMessage && !r2.importScripts) {
                  var e4 = true, t3 = r2.onmessage;
                  return r2.onmessage = function() {
                    e4 = false;
                  }, r2.postMessage("", "*"), r2.onmessage = t3, e4;
                }
              })() ? (a = "setImmediate$" + Math.random() + "$", r2.addEventListener ? r2.addEventListener("message", d, false) : r2.attachEvent("onmessage", d), function(e4) {
                r2.postMessage(a + e4, "*");
              }) : r2.MessageChannel ? ((t2 = new MessageChannel()).port1.onmessage = function(e4) {
                c(e4.data);
              }, function(e4) {
                t2.port2.postMessage(e4);
              }) : l && "onreadystatechange" in l.createElement("script") ? (s = l.documentElement, function(e4) {
                var t3 = l.createElement("script");
                t3.onreadystatechange = function() {
                  c(e4), t3.onreadystatechange = null, s.removeChild(t3), t3 = null;
                }, s.appendChild(t3);
              }) : function(e4) {
                setTimeout(c, 0, e4);
              }, e3.setImmediate = function(e4) {
                "function" != typeof e4 && (e4 = new Function("" + e4));
                for (var t3 = new Array(arguments.length - 1), r3 = 0; r3 < t3.length; r3++) t3[r3] = arguments[r3 + 1];
                var n2 = { callback: e4, args: t3 };
                return h[o] = n2, i(o), o++;
              }, e3.clearImmediate = f;
            }
            function f(e4) {
              delete h[e4];
            }
            function c(e4) {
              if (u) setTimeout(c, 0, e4);
              else {
                var t3 = h[e4];
                if (t3) {
                  u = true;
                  try {
                    !(function(e5) {
                      var t4 = e5.callback, r3 = e5.args;
                      switch (r3.length) {
                        case 0:
                          t4();
                          break;
                        case 1:
                          t4(r3[0]);
                          break;
                        case 2:
                          t4(r3[0], r3[1]);
                          break;
                        case 3:
                          t4(r3[0], r3[1], r3[2]);
                          break;
                        default:
                          t4.apply(n, r3);
                      }
                    })(t3);
                  } finally {
                    f(e4), u = false;
                  }
                }
              }
            }
            function d(e4) {
              e4.source === r2 && "string" == typeof e4.data && 0 === e4.data.indexOf(a) && c(+e4.data.slice(a.length));
            }
          })("undefined" == typeof self ? void 0 === e2 ? this : e2 : self);
        }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
      }, {}] }, {}, [10])(10);
    });
  }
});

// PhantasyPhysics/src/backend/ammo/AmmoBackend.ts
import * as THREE from "three";

// PhantasyPhysics/src/debug/DebugDrawer.ts
import {
  BufferAttribute,
  BufferGeometry,
  LineBasicMaterial,
  LineSegments,
  StaticDrawUsage
} from "three";
var AmmoDebugConstants = {
  NoDebug: 0,
  DrawWireframe: 1,
  DrawAabb: 2,
  DrawContactPoints: 8,
  DrawConstraints: 1 << 11,
  DrawConstraintLimits: 1 << 12,
  DrawOnTop: 1 << 15
};
function readWasmString(api, ptr) {
  const heap = api.HEAPU8;
  let end = ptr;
  while (heap[end] !== 0) {
    end += 1;
  }
  return new TextDecoder().decode(heap.subarray(ptr, end));
}
var DebugDrawer = class {
  scene;
  world;
  options;
  debugDrawMode;
  geometry;
  index = 0;
  mesh;
  enabled = false;
  debugDrawer;
  api;
  positionAttribute;
  colorAttribute;
  lineMaterial;
  disposed = false;
  constructor(scene, world, api, options = {}) {
    this.scene = scene;
    this.world = world;
    this.api = api;
    this.options = options;
    this.debugDrawMode = options.debugDrawMode ?? AmmoDebugConstants.DrawWireframe;
    const drawOnTop = !!(this.debugDrawMode & AmmoDebugConstants.DrawOnTop);
    const maxBufferSize = options.maxBufferSize ?? 1e6;
    this.geometry = new BufferGeometry();
    const vertices = new Float32Array(maxBufferSize * 3);
    const colors = new Float32Array(maxBufferSize * 3);
    this.positionAttribute = new BufferAttribute(vertices, 3).setUsage(StaticDrawUsage);
    this.colorAttribute = new BufferAttribute(colors, 3).setUsage(StaticDrawUsage);
    this.geometry.setAttribute("position", this.positionAttribute);
    this.geometry.setAttribute("color", this.colorAttribute);
    this.lineMaterial = new LineBasicMaterial({
      vertexColors: true,
      depthTest: !drawOnTop
    });
    this.mesh = new LineSegments(this.geometry, this.lineMaterial);
    if (drawOnTop) {
      this.mesh.renderOrder = 999;
    }
    this.mesh.frustumCulled = false;
    const nativeDrawer = new api.DebugDrawer();
    nativeDrawer.drawLine = (from, to, color) => this.drawLine(from, to, color);
    nativeDrawer.drawContactPoint = (pointOnB, normalOnB, distance, lifeTime, color) => this.drawContactPoint(pointOnB, normalOnB, distance, lifeTime, color);
    nativeDrawer.reportErrorWarning = (warningString) => this.reportErrorWarning(warningString);
    nativeDrawer.draw3dText = (location, textString) => this.draw3dText(location, textString);
    nativeDrawer.setDebugMode = (mode) => this.setDebugMode(mode);
    nativeDrawer.getDebugMode = () => this.getDebugMode();
    this.debugDrawer = nativeDrawer;
    this.world.setDebugDrawer(nativeDrawer);
  }
  enable() {
    if (this.enabled || this.disposed) {
      return;
    }
    this.enabled = true;
    this.scene.add(this.mesh);
  }
  disable() {
    if (!this.enabled) {
      return;
    }
    this.enabled = false;
    this.scene.remove(this.mesh);
  }
  update() {
    if (!this.enabled || this.disposed) {
      return;
    }
    if (this.index !== 0) {
      this.positionAttribute.needsUpdate = true;
      this.colorAttribute.needsUpdate = true;
    }
    this.index = 0;
    this.world.debugDrawWorld();
    this.geometry.setDrawRange(0, this.index);
  }
  drawLine(from, to, color) {
    const heap = this.api.HEAPF32;
    const r = heap[(color + 0) / 4];
    const g = heap[(color + 4) / 4];
    const b = heap[(color + 8) / 4];
    const positions = this.positionAttribute;
    const colors = this.colorAttribute;
    if (this.index + 1 >= positions.array.length / 3) {
      return;
    }
    positions.setXYZ(this.index, heap[(from + 0) / 4], heap[(from + 4) / 4], heap[(from + 8) / 4]);
    colors.setXYZ(this.index++, r, g, b);
    positions.setXYZ(this.index, heap[(to + 0) / 4], heap[(to + 4) / 4], heap[(to + 8) / 4]);
    colors.setXYZ(this.index++, r, g, b);
  }
  drawContactPoint(pointOnB, normalOnB, distance, _lifeTime, color) {
    const heap = this.api.HEAPF32;
    const r = heap[(color + 0) / 4];
    const g = heap[(color + 4) / 4];
    const b = heap[(color + 8) / 4];
    const x = heap[(pointOnB + 0) / 4];
    const y = heap[(pointOnB + 4) / 4];
    const z = heap[(pointOnB + 8) / 4];
    const positions = this.positionAttribute;
    const colors = this.colorAttribute;
    if (this.index + 1 >= positions.array.length / 3) {
      return;
    }
    positions.setXYZ(this.index, x, y, z);
    colors.setXYZ(this.index++, r, g, b);
    positions.setXYZ(
      this.index,
      x + heap[(normalOnB + 0) / 4] * distance,
      y + heap[(normalOnB + 4) / 4] * distance,
      z + heap[(normalOnB + 8) / 4] * distance
    );
    colors.setXYZ(this.index++, r, g, b);
  }
  reportErrorWarning(warningString) {
    console.warn(readWasmString(this.api, warningString));
  }
  draw3dText(_location, _textString) {
  }
  setDebugMode(debugMode) {
    this.debugDrawMode = debugMode;
    this.lineMaterial.depthTest = !(debugMode & AmmoDebugConstants.DrawOnTop);
    this.mesh.renderOrder = debugMode & AmmoDebugConstants.DrawOnTop ? 999 : 0;
  }
  /** DebugDrawerFacade 接口要求的别名方法 */
  setMode(debugMode) {
    this.setDebugMode(debugMode);
  }
  getDebugMode() {
    return this.debugDrawMode;
  }
  /** 仅释放本绘制器资源，不销毁物理世界 */
  dispose() {
    if (this.disposed) {
      return;
    }
    this.disable();
    this.disposeDrawer();
  }
  disposeDrawer() {
    this.disposed = true;
    this.world.setDebugDrawer(null);
    this.geometry.dispose();
    this.lineMaterial.dispose();
    if (this.debugDrawer) {
      this.api.destroy(this.debugDrawer);
    }
    this.debugDrawer = void 0;
  }
};

// PhantasyPhysics/src/softbody/SoftRopeBody.ts
var SoftRopeBody = class {
  /** 原生 btSoftBody 句柄；由 AmmoBackend 创建与销毁，销毁后不可再访问 */
  native;
  /** 节点数量（= ropeSegments + 1） */
  nodeCount;
  /** 绳体静止总长度（m） */
  ropeLengthM;
  /** 每段静止长度（m）= ropeLengthM / (nodeCount - 1) */
  restSegmentLengthM;
  /** 是否启用弹性模式 */
  stretchEnabled;
  /** 弹性模式最大伸长比例 */
  stretchLimit;
  /** 已通过 addSoftRopeAnchor 锚定到刚体的节点索引集合（长度投影时的固定端） */
  anchoredNodes = /* @__PURE__ */ new Set();
  /** 是否启用 Bullet 原生固定链长投影 */
  fixedLengthEnabled;
  /** 原生固定链长投影的每位置迭代遍数 */
  lengthIterations;
  /**
   * @param native 原生软体句柄
   * @param nodeCount 节点数量
   * @param ropeLengthM 静止总长（m）
   * @param stretchEnabled 是否弹性模式
   * @param stretchLimit 弹性模式最大伸长比例
   * @param fixedLengthEnabled 是否启用原生固定链长投影
   * @param lengthIterations 原生固定链长投影迭代遍数
   */
  constructor(native, nodeCount, ropeLengthM, stretchEnabled = false, stretchLimit = 1.5, fixedLengthEnabled = false, lengthIterations = 128) {
    this.native = native;
    this.nodeCount = nodeCount;
    this.ropeLengthM = ropeLengthM;
    this.restSegmentLengthM = ropeLengthM / Math.max(1, nodeCount - 1);
    this.stretchEnabled = stretchEnabled;
    this.stretchLimit = stretchLimit;
    this.fixedLengthEnabled = fixedLengthEnabled;
    this.lengthIterations = lengthIterations;
  }
};

// PhantasyPhysics/src/backend/ammo/AmmoBackend.ts
var AmmoBackend = class {
  name = "ammo";
  api;
  world;
  capabilities = {
    constraints: true,
    softBodies: true,
    raycast: false,
    debugDraw: true,
    compoundShapes: true
  };
  core;
  initialized = false;
  disposed = false;
  softBodies = false;
  /** 软体+刚体原生世界；仅 softBodies:true 初始化时存在 */
  softWorld;
  /** 由本后端创建、尚未销毁的软绳集合（含包装对象），用于 dispose 兜底回收 */
  _softRopes = /* @__PURE__ */ new Set();
  _rbStates = /* @__PURE__ */ new Map();
  _compoundChildren = /* @__PURE__ */ new Map();
  _constraints = [];
  _opsTemps = /* @__PURE__ */ new Map();
  _rawBodies = [];
  constructor(api) {
    if (!api) {
      throw new Error("AmmoBackend requires an Ammo API object");
    }
    this.api = api;
  }
  get nativeWorld() {
    if (!this.world) {
      throw new Error("AmmoBackend is not initialized");
    }
    return this.world;
  }
  ptrOf(obj) {
    const values = Object.values(obj);
    const first = values.length > 0 ? values[0] : void 0;
    if (typeof first === "number" || first !== null && typeof first === "object") {
      return first;
    }
    return obj;
  }
  numericParam(params, key, fallback) {
    const value = params[key];
    return typeof value === "number" ? value : fallback;
  }
  optionalNumericParam(params, key) {
    const value = params[key];
    return typeof value === "number" ? value : void 0;
  }
  init(config) {
    if (this.initialized) {
      return;
    }
    if (this.disposed) {
      throw new Error("AmmoBackend has already been disposed");
    }
    const api = this.api;
    this.softBodies = !!config.softBodies;
    this.softWorld = void 0;
    let core;
    let world;
    if (!this.softBodies) {
      const collisionConfiguration = new api.btDefaultCollisionConfiguration();
      const dispatcher = new api.btCollisionDispatcher(collisionConfiguration);
      const broadphase = new api.btDbvtBroadphase();
      const solver = new api.btSequentialImpulseConstraintSolver();
      this.registerGImpactAlgorithm(dispatcher);
      world = new api.btDiscreteDynamicsWorld(dispatcher, broadphase, solver, collisionConfiguration);
      core = { collisionConfiguration, dispatcher, broadphase, solver };
    } else {
      const collisionConfiguration = new api.btSoftBodyRigidBodyCollisionConfiguration();
      const dispatcher = new api.btCollisionDispatcher(collisionConfiguration);
      const broadphase = new api.btDbvtBroadphase();
      const solver = new api.btSequentialImpulseConstraintSolver();
      const softBodySolver = new api.btDefaultSoftBodySolver();
      this.registerGImpactAlgorithm(dispatcher);
      const softWorld = new api.btSoftRigidDynamicsWorld(dispatcher, broadphase, solver, collisionConfiguration, softBodySolver);
      this.softWorld = softWorld;
      world = softWorld;
      core = { collisionConfiguration, dispatcher, broadphase, solver, softBodySolver };
    }
    const gravityVec = new api.btVector3(config.gravity.x, config.gravity.y, config.gravity.z);
    world.setGravity(gravityVec);
    core.gravity = gravityVec;
    this.core = core;
    this.world = world;
    this.initialized = true;
  }
  /**
   * 为 dispatcher 注册 GImpact 碰撞算法。
   * Bullet 默认只在 Demos 中手动调用 btGImpactCollisionAlgorithm::registerAlgorithm，
   * 库本身不注册；Ammo 绑定把该静态方法挂到了构造函数的 prototype 上（静态属性不存在），
   * 因此这里通过 prototype 调用。ammo.d.ts 把 registerAlgorithm 声明为实例方法，但 C++ 中它是 static。
   */
  registerGImpactAlgorithm(dispatcher) {
    this.api.btGImpactCollisionAlgorithm.prototype.registerAlgorithm(dispatcher);
  }
  isDisposed() {
    return this.disposed;
  }
  setGravity(gravity) {
    if (!this.world || !this.core) {
      return;
    }
    const api = this.api;
    const newGravity = new api.btVector3(gravity.x, gravity.y, gravity.z);
    this.world.setGravity(newGravity);
    const old = this.core.gravity;
    this.core.gravity = newGravity;
    if (old) {
      api.destroy(old);
    }
  }
  step(deltaSeconds, maxSubSteps, fixedTimeStep) {
    if (!this.world) {
      return;
    }
    this.world.stepSimulation(deltaSeconds, maxSubSteps, fixedTimeStep);
  }
  // ===================== 软体（软绳） =====================
  /** 获取软体+刚体原生世界；以非软体模式初始化时返回 undefined */
  getSoftWorld() {
    return this.softWorld;
  }
  /** 当前世界是否启用了 Bullet SoftBody 支持 */
  isSoftBodyWorldEnabled() {
    return !!this.softWorld;
  }
  /** 断言软体世界已启用，否则抛出明确错误（调用方需在 create 时传 softBodies:true） */
  assertSoftWorld() {
    if (!this.softWorld) {
      throw new Error("[AmmoBackend] soft body world is not enabled; create PhantasyPhysics with softBodies:true");
    }
    return this.softWorld;
  }
  /**
   * 创建一根 Bullet SoftBody 直线软绳，并把静止长度、节点位置、求解参数、材质与碰撞组一次配置到位。
   *
   * 实现要点：
   * - 先用 CreateRope 在两端点连线上创建直线绳，使每段静止长度自动等于 ropeLengthM / (nodeCount - 1)；
   *   随后再把节点覆盖到传入的曲线初始位置（Ammo 未暴露 Link.m_rl 写入）。
   * - CreateRope 的 res 参数等于内部段数减一，因此传 linkCount - 1 才会得到 linkCount + 1 个节点。
   * - 所有临时 btVector3 / btSoftBodyHelpers 都在 finally 显式销毁；若中途失败则销毁尚未入世界的软绳。
   */
  createSoftRope(options) {
    const softWorld = this.assertSoftWorld();
    if (!options || !Array.isArray(options.nodePositions) || options.nodePositions.length < 2) {
      throw new RangeError("[AmmoBackend] createSoftRope requires at least 2 nodePositions");
    }
    const nodeCount = options.nodePositions.length;
    const linkCount = nodeCount - 1;
    for (const p of options.nodePositions) {
      if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) {
        throw new RangeError("[AmmoBackend] createSoftRope nodePositions contains non-finite coordinate");
      }
    }
    if (!Number.isFinite(options.ropeLengthM) || options.ropeLengthM <= 0) {
      throw new RangeError("[AmmoBackend] createSoftRope ropeLengthM must be a finite positive number");
    }
    if (!Number.isFinite(options.totalMassKg) || options.totalMassKg <= 0) {
      throw new RangeError("[AmmoBackend] createSoftRope totalMassKg must be a finite positive number");
    }
    if (!Number.isFinite(options.radiusM) || options.radiusM < 0) {
      throw new RangeError("[AmmoBackend] createSoftRope radiusM must be a finite non-negative number");
    }
    const api = this.api;
    const helpers = new api.btSoftBodyHelpers();
    const fromVec = new api.btVector3(0, 0, 0);
    const toVec = new api.btVector3(0, 0, 0);
    const tempVec = new api.btVector3(0, 0, 0);
    let rope;
    try {
      const first = options.nodePositions[0];
      const last = options.nodePositions[nodeCount - 1];
      let dx = last.x - first.x;
      let dy = last.y - first.y;
      let dz = last.z - first.z;
      let dist = Math.hypot(dx, dy, dz);
      if (dist < 1e-9) {
        dx = 1;
        dy = 0;
        dz = 0;
        dist = 1;
      }
      fromVec.setValue(first.x, first.y, first.z);
      toVec.setValue(
        first.x + dx / dist * options.ropeLengthM,
        first.y + dy / dist * options.ropeLengthM,
        first.z + dz / dist * options.ropeLengthM
      );
      rope = helpers.CreateRope(softWorld.getWorldInfo(), fromVec, toVec, linkCount - 1, 0);
      if (!rope) {
        throw new Error("[AmmoBackend] CreateRope returned null");
      }
      const nodes = rope.get_m_nodes();
      if (nodes.size() !== nodeCount) {
        throw new Error("[AmmoBackend] CreateRope produced " + nodes.size() + " nodes, expected " + nodeCount);
      }
      rope.setTotalMass(options.totalMassKg, false);
      rope.getCollisionShape().setMargin(Math.max(0, options.radiusM));
      for (let i = 0; i < nodeCount; i++) {
        const p = options.nodePositions[i];
        const node = nodes.at(i);
        tempVec.setValue(p.x, p.y, p.z);
        node.set_m_x(tempVec);
        node.set_m_q(tempVec);
        tempVec.setValue(0, 0, 0);
        node.set_m_v(tempVec);
        node.set_m_f(tempVec);
      }
      const cfg = rope.get_m_cfg();
      cfg.set_kDP(options.damping);
      cfg.set_kDF(options.friction);
      cfg.set_kDG(options.drag);
      cfg.set_kAHR(options.anchorHardness);
      cfg.set_kCHR(options.contactHardness);
      cfg.set_kKHR(options.kineticContactHardness);
      cfg.set_piterations(Math.max(1, Math.round(options.pIterations)));
      cfg.set_viterations(Math.max(0, Math.round(options.vIterations)));
      cfg.set_diterations(Math.max(0, Math.round(options.dIterations)));
      const materials = rope.get_m_materials();
      let linkMaterial = materials.size() > 0 ? materials.at(0) : void 0;
      if (!linkMaterial) {
        linkMaterial = rope.appendMaterial();
      }
      linkMaterial.set_m_kLST(options.linkStiffness);
      linkMaterial.set_m_kAST(options.linkStiffness);
      linkMaterial.set_m_kVST(options.linkStiffness);
      if (options.bending && options.bending.enabled) {
        const bendMaterial = rope.appendMaterial();
        const stiffness = Math.min(1, Math.max(0, options.bending.stiffness));
        bendMaterial.set_m_kLST(stiffness);
        bendMaterial.set_m_kAST(stiffness);
        bendMaterial.set_m_kVST(stiffness);
        rope.generateBendingConstraints(Math.max(1, Math.round(options.bending.distance)), bendMaterial);
      }
      const fixedLengthEnabled = options.fixedLengthEnabled ?? !options.stretchEnabled;
      const lengthIterations = options.lengthIterations !== void 0 && Number.isFinite(options.lengthIterations) ? Math.max(1, Math.round(options.lengthIterations)) : 128;
      const stretchLimit = options.stretchLimit !== void 0 && Number.isFinite(options.stretchLimit) && options.stretchLimit >= 1 ? options.stretchLimit : 1.5;
      rope.setFixedRopeChainRestSegmentLength(options.ropeLengthM / linkCount);
      rope.setFixedRopeChainIterations(lengthIterations);
      rope.setFixedRopeChainEnabled(fixedLengthEnabled);
      rope.setFixedRopeChainStretchCapEnabled(!!options.stretchEnabled && !fixedLengthEnabled);
      rope.setFixedRopeChainMaxLength(options.ropeLengthM * stretchLimit);
      softWorld.addSoftBody(rope, options.collisionGroup, options.collisionMask);
      const body = new SoftRopeBody(rope, nodeCount, options.ropeLengthM, !!options.stretchEnabled, stretchLimit, fixedLengthEnabled, lengthIterations);
      this._softRopes.add(body);
      rope = void 0;
      return body;
    } finally {
      try {
        api.destroy(helpers);
        api.destroy(fromVec);
        api.destroy(toVec);
        api.destroy(tempVec);
      } catch (e) {
        console.warn("[AmmoBackend] destroy soft rope temporaries failed", e);
      }
      if (rope) {
        try {
          api.destroy(rope);
        } catch {
        }
      }
    }
  }
  /** 从世界移除并销毁一根软绳（幂等）；调用方必须先断开引用它的端点约束/锚点 */
  removeSoftRope(rope) {
    if (!this._softRopes.has(rope)) {
      return;
    }
    this._softRopes.delete(rope);
    if (this.softWorld) {
      try {
        this.softWorld.removeSoftBody(rope.native);
      } catch (e) {
        console.warn("[AmmoBackend] removeSoftBody failed", e);
      }
    }
    try {
      this.api.destroy(rope.native);
    } catch (e) {
      console.warn("[AmmoBackend] destroy soft body failed", e);
    }
  }
  // ===================== 形状 =====================
  extractMeshData(root) {
    root.updateWorldMatrix(true, true);
    const inverse = new THREE.Matrix4();
    inverse.copy(root.matrixWorld).invert();
    const matrixWorld = Array.from(root.matrixWorld.elements);
    const vertices = [];
    const matrices = [];
    const indexes = [];
    root.traverse((object) => {
      const mesh = object;
      if (!mesh.isMesh) {
        return;
      }
      if (!mesh.visible) {
        return;
      }
      const transform = new THREE.Matrix4();
      if (mesh === root) {
        transform.identity();
      } else {
        mesh.updateWorldMatrix(true, false);
        transform.multiplyMatrices(inverse, mesh.matrixWorld);
      }
      const geometry = mesh.geometry;
      if (!geometry) {
        return;
      }
      const position = geometry.attributes.position;
      if (!position) {
        return;
      }
      let positions;
      if ("isInterleavedBufferAttribute" in position) {
        const interleaved = position;
        const result = new Float32Array(interleaved.count * interleaved.itemSize);
        let interleavedIndex = interleaved.offset;
        let positionIndex = 0;
        while (positionIndex < result.length) {
          for (let e = 0; e < interleaved.itemSize; e++) {
            result[positionIndex++] = interleaved.array[interleavedIndex + e];
          }
          interleavedIndex += interleaved.data.stride;
        }
        positions = result;
      } else {
        positions = position.array;
      }
      vertices.push(positions);
      matrices.push(transform.elements);
      indexes.push(geometry.index ? geometry.index.array : null);
    });
    return { vertices, matrices, indexes, matrixWorld };
  }
  createTorusShape(params) {
    const api = this.api;
    const radius = params.radius ?? 1;
    const tube = params.tube ?? 0.4;
    const tubularSegments = params.tubularSegments ?? 8;
    const subdivisions = Math.max(1, Math.floor(tubularSegments));
    const gap = Math.sqrt(2 * tube * tube - 2 * tube * tube * Math.cos(2 * Math.PI / subdivisions));
    const halfExtents = new api.btVector3(tube, Math.PI / subdivisions + 0.5 * gap, tube);
    const cylinderShape = new api.btCylinderShape(halfExtents);
    api.destroy(halfExtents);
    cylinderShape.setMargin(0.05);
    const compoundShape = new api.btCompoundShape();
    const forward = new api.btVector3(0, 0, 1);
    const transform = new api.btTransform();
    for (let x = 0; x < subdivisions; x++) {
      const angle = x * 2 * Math.PI / subdivisions;
      const position = new api.btVector3(0, radius, 0);
      position.rotate(forward, angle);
      const rotation = new api.btQuaternion(0, 0, 0, 1);
      rotation.setRotation(forward, angle + Math.PI / 2);
      transform.setIdentity();
      transform.setOrigin(position);
      transform.setRotation(rotation);
      compoundShape.addChildShape(transform, cylinderShape);
      api.destroy(position);
      api.destroy(rotation);
    }
    api.destroy(forward);
    api.destroy(transform);
    this._compoundChildren.set(this.ptrOf(compoundShape), { shape: compoundShape, children: [cylinderShape] });
    return compoundShape;
  }
  createHullShape(data, params) {
    const api = this.api;
    const margin = params.margin ?? 0.01;
    const { vertices, matrices } = data;
    const matrix = new THREE.Matrix4();
    const vertex = new THREE.Vector3();
    const bounds = new THREE.Box3();
    let vertexCount = 0;
    for (let i = 0; i < vertices.length; i++) {
      const components = vertices[i];
      if (!components || components.length === 0) {
        continue;
      }
      matrix.fromArray(matrices[i]);
      for (let j = 0; j < components.length; j += 3) {
        vertex.set(components[j], components[j + 1], components[j + 2]).applyMatrix4(matrix);
        bounds.expandByPoint(vertex);
        vertexCount++;
      }
    }
    const center = new THREE.Vector3();
    bounds.getCenter(center);
    const hull = new api.btConvexHullShape();
    hull.setMargin(margin);
    const btVertex = new api.btVector3();
    const maxVertices = this.numericParam(params, "hullMaxVertices", 1e5);
    const stride = vertexCount > maxVertices ? Math.ceil(vertexCount / maxVertices) : 1;
    let used = 0;
    for (let i = 0; i < vertices.length; i++) {
      const components = vertices[i];
      if (!components || components.length === 0) {
        continue;
      }
      matrix.fromArray(matrices[i]);
      for (let j = 0; j < components.length; j += 3) {
        used++;
        const isLast = used === vertexCount;
        if (!isLast && (used - 1) % stride !== 0) {
          continue;
        }
        vertex.set(components[j], components[j + 1], components[j + 2]).applyMatrix4(matrix).sub(center);
        btVertex.setValue(vertex.x, vertex.y, vertex.z);
        hull.addPoint(btVertex, isLast);
      }
    }
    let collisionShape = hull;
    try {
      if (hull.getNumVertices() >= 100) {
        const shapeHull = new api.btShapeHull(hull);
        shapeHull.buildHull(margin);
        api.destroy(hull);
        const vertexPtr = api.getPointer(shapeHull.getVertexPointer());
        const numVertices = shapeHull.numVertices();
        const points = [];
        const baseIndex = vertexPtr >> 2;
        for (let i = 0; i < numVertices; i++) {
          const offset = baseIndex + i * 4;
          points.push(api.HEAPF32[offset], api.HEAPF32[offset + 1], api.HEAPF32[offset + 2]);
        }
        collisionShape = new api.btConvexHullShape(points, numVertices);
        api.destroy(shapeHull);
      }
    } finally {
      api.destroy(btVertex);
    }
    return collisionShape;
  }
  /**
   * 把 extractMeshData 收集到的全部三角形烘焙到 root 局部空间的 btTriangleMesh。
   * 每个 Mesh 的顶点先乘各自的局部矩阵（data.matrices[i]），再逐个三角形写入。
   * 返回的 triMesh 由调用方负责在形状销毁时释放（挂到 shape.resources 上）。
   */
  buildTriangleMesh(data) {
    const api = this.api;
    const { vertices, indexes } = data;
    const va = new THREE.Vector3();
    const vb = new THREE.Vector3();
    const vc = new THREE.Vector3();
    const matrix = new THREE.Matrix4();
    const bta = new api.btVector3();
    const btb = new api.btVector3();
    const btc = new api.btVector3();
    const triMesh = new api.btTriangleMesh(true, false);
    try {
      for (let i = 0; i < vertices.length; i++) {
        const components = vertices[i];
        if (!components) {
          continue;
        }
        const index = indexes[i] ?? null;
        matrix.fromArray(data.matrices[i]);
        if (index) {
          for (let j = 0; j < index.length; j += 3) {
            const ai = index[j] * 3;
            const bi = index[j + 1] * 3;
            const ci = index[j + 2] * 3;
            va.set(components[ai], components[ai + 1], components[ai + 2]).applyMatrix4(matrix);
            vb.set(components[bi], components[bi + 1], components[bi + 2]).applyMatrix4(matrix);
            vc.set(components[ci], components[ci + 1], components[ci + 2]).applyMatrix4(matrix);
            bta.setValue(va.x, va.y, va.z);
            btb.setValue(vb.x, vb.y, vb.z);
            btc.setValue(vc.x, vc.y, vc.z);
            triMesh.addTriangle(bta, btb, btc, false);
          }
        } else {
          for (let j = 0; j < components.length; j += 9) {
            va.set(components[j + 0], components[j + 1], components[j + 2]).applyMatrix4(matrix);
            vb.set(components[j + 3], components[j + 4], components[j + 5]).applyMatrix4(matrix);
            vc.set(components[j + 6], components[j + 7], components[j + 8]).applyMatrix4(matrix);
            bta.setValue(va.x, va.y, va.z);
            btb.setValue(vb.x, vb.y, vb.z);
            btc.setValue(vc.x, vc.y, vc.z);
            triMesh.addTriangle(bta, btb, btc, false);
          }
        }
      }
      const localScale = new api.btVector3(1, 1, 1);
      triMesh.setScaling(localScale);
      api.destroy(localScale);
      return triMesh;
    } finally {
      api.destroy(bta);
      api.destroy(btb);
      api.destroy(btc);
    }
  }
  createTriMeshShape(data, options) {
    const api = this.api;
    const triMesh = this.buildTriangleMesh(data);
    const collisionShape = options.concave ? new api.btBvhTriangleMeshShape(triMesh, true, true) : new api.btConvexTriangleMeshShape(triMesh, true);
    collisionShape.resources = [triMesh];
    return collisionShape;
  }
  /**
   * GImpact 可动凹体：btGImpactMeshShape 允许动态刚体（btBvhTriangleMeshShape 只适合静态）。
   * 必须调用 updateBound() 初始化内部 AABB/量化数据；setLocalScaling 之后也要再次刷新，
   * 见 applyShapeTransform。
   */
  createGImpactMeshShape(data) {
    const api = this.api;
    const triMesh = this.buildTriangleMesh(data);
    const collisionShape = new api.btGImpactMeshShape(triMesh);
    collisionShape.updateBound();
    collisionShape.resources = [triMesh];
    return collisionShape;
  }
  createShape(shape, params = {}, object) {
    const api = this.api;
    let normalized = shape;
    if (normalized === "extrude") normalized = "hacd";
    if (normalized === "mesh" || normalized === "convex") normalized = "convexMesh";
    if (normalized === "concave") normalized = "concaveMesh";
    if (normalized === "GImpact" || normalized === "gimpactMesh") normalized = "gimpact";
    if (!normalized || normalized === "unknown") normalized = "box";
    let data;
    const getData = () => {
      if (!data) {
        if (!object) {
          throw new Error(`Shape "${normalized}" requires a Three.js object`);
        }
        data = this.extractMeshData(object);
      }
      return data;
    };
    const axis = params.axis ?? "y";
    let collisionShape;
    switch (normalized) {
      case "box": {
        const width = typeof params.width === "number" ? params.width : 1;
        const height = typeof params.height === "number" ? params.height : 1;
        const depth = typeof params.depth === "number" ? params.depth : 1;
        const half = new api.btVector3(width / 2, height / 2, depth / 2);
        collisionShape = new api.btBoxShape(half);
        api.destroy(half);
        break;
      }
      case "sphere": {
        const radius = typeof params.radius === "number" ? params.radius : 0.5;
        collisionShape = new api.btSphereShape(radius);
        break;
      }
      case "cylinder": {
        const radius = typeof params.radius === "number" ? params.radius : typeof params.radiusTop === "number" ? params.radiusTop : 1;
        const heightValue = typeof params.height === "number" ? params.height : 1;
        const h = heightValue / 2;
        const half = new api.btVector3(radius, h, radius);
        if (axis === "x") {
          half.setValue(h, radius, radius);
          collisionShape = new api.btCylinderShapeX(half);
        } else if (axis === "z") {
          half.setValue(radius, radius, h);
          collisionShape = new api.btCylinderShapeZ(half);
        } else {
          collisionShape = new api.btCylinderShape(half);
        }
        api.destroy(half);
        break;
      }
      case "cone": {
        const r = typeof params.radius === "number" ? params.radius : 1;
        const h = typeof params.height === "number" ? params.height : 1;
        if (axis === "x") collisionShape = new api.btConeShapeX(r, h);
        else if (axis === "z") collisionShape = new api.btConeShapeZ(r, h);
        else collisionShape = new api.btConeShape(r, h);
        break;
      }
      case "capsule": {
        const r = typeof params.radius === "number" ? params.radius : 0.5;
        const h = typeof params.height === "number" ? params.height : 1;
        if (axis === "x") collisionShape = new api.btCapsuleShapeX(r, h);
        else if (axis === "z") collisionShape = new api.btCapsuleShapeZ(r, h);
        else collisionShape = new api.btCapsuleShape(r, h);
        break;
      }
      case "torus":
        collisionShape = this.createTorusShape(params);
        break;
      case "plane": {
        const d = getData();
        collisionShape = this.createTriMeshShape(d, { ...params, concave: false });
        break;
      }
      case "hull": {
        const d = getData();
        collisionShape = this.createHullShape(d, params);
        break;
      }
      case "hacd": {
        console.warn("hacd shape is not supported by the loaded Ammo build; falling back to box");
        collisionShape = this.createShape("box", params, object);
        break;
      }
      case "convexMesh":
      case "concaveMesh": {
        const d = getData();
        collisionShape = this.createTriMeshShape(d, { ...params, concave: normalized === "concaveMesh" });
        break;
      }
      case "gimpact": {
        const d = getData();
        collisionShape = this.createGImpactMeshShape(d);
        break;
      }
      case "vhacd":
        console.warn("vhacd shape is not implemented in PhantasyPhysics; compute convex pieces and pass convexMesh/compound instead");
        collisionShape = this.createShape("box", params, object);
        break;
      default:
        console.warn(`Shape "${normalized}" is not supported by AmmoBackend; falling back to box`);
        collisionShape = this.createShape("box", params, object);
        break;
    }
    const { x, y, z } = params;
    if (x || y || z) {
      collisionShape._compoundOffset = { x: x || 0, y: y || 0, z: z || 0 };
    }
    return collisionShape;
  }
  applyShapeTransform(shape, position, quaternion, scale, margin) {
    const api = this.api;
    shape.setMargin(margin);
    const localTransform = new api.btTransform();
    localTransform.setIdentity();
    const origin = new api.btVector3(position.x, position.y, position.z);
    localTransform.setOrigin(origin);
    api.destroy(origin);
    const rotation = new api.btQuaternion(0, 0, 0, 1);
    rotation.setValue(quaternion.x, quaternion.y, quaternion.z, quaternion.w);
    localTransform.setRotation(rotation);
    api.destroy(rotation);
    const localScale = new api.btVector3(scale.x, scale.y, scale.z);
    shape.setLocalScaling(localScale);
    api.destroy(localScale);
    if (shape instanceof this.api.btGImpactMeshShape) {
      shape.updateBound();
    }
    return localTransform;
  }
  createCompoundShape(children) {
    const api = this.api;
    const compoundShape = new api.btCompoundShape();
    const actualChildren = [];
    for (const child of children) {
      if (!child) {
        continue;
      }
      const { _childOffset, _compoundOffset } = child;
      let transform;
      if (_childOffset) {
        const { pos, quat, scale, margin } = _childOffset;
        transform = this.applyShapeTransform(child, pos, quat, scale, margin ?? 0.01);
      } else {
        transform = new api.btTransform();
        transform.setIdentity();
        if (_compoundOffset) {
          const offset = new api.btVector3(_compoundOffset.x || 0, _compoundOffset.y || 0, _compoundOffset.z || 0);
          transform.setOrigin(offset);
          api.destroy(offset);
        }
      }
      compoundShape.addChildShape(transform, child);
      api.destroy(transform);
      actualChildren.push(child);
    }
    this._compoundChildren.set(this.ptrOf(compoundShape), { shape: compoundShape, children: actualChildren });
    return compoundShape;
  }
  destroyShape(shape) {
    if (!shape) {
      return;
    }
    const api = this.api;
    const key = this.ptrOf(shape);
    let resources;
    try {
      if (Array.isArray(shape.resources)) {
        resources = [...shape.resources];
        delete shape.resources;
      }
    } catch {
    }
    try {
      api.destroy(shape);
    } catch (e) {
      console.warn("[PhantasyPhysics] destroy collision shape failed", e);
    }
    if (resources) {
      for (const res of resources) {
        if (!res) {
          continue;
        }
        try {
          api.destroy(res);
        } catch (e) {
          console.warn("[PhantasyPhysics] destroy collision shape resource failed", e);
        }
      }
    }
    const record = this._compoundChildren.get(key);
    this._compoundChildren.delete(key);
    if (record) {
      for (const child of record.children) {
        this.destroyShape(child);
      }
    }
  }
  // ===================== 刚体 =====================
  createRigidBody(shape, localTransform, mass, disableDeactivation) {
    const api = this.api;
    const motionState = new api.btDefaultMotionState(localTransform);
    const localInertia = new api.btVector3(0, 0, 0);
    if (mass > 0) {
      shape.calculateLocalInertia(mass, localInertia);
    }
    const rbInfo = new api.btRigidBodyConstructionInfo(mass, motionState, shape, localInertia);
    const rigidBody = new api.btRigidBody(rbInfo);
    try {
      api.destroy(rbInfo);
    } catch (e) {
      console.warn("[PhantasyPhysics] destroy rbInfo failed", e);
    }
    try {
      api.destroy(localInertia);
    } catch (e) {
      console.warn("[PhantasyPhysics] destroy localInertia failed", e);
    }
    try {
      if (localTransform) {
        api.destroy(localTransform);
      }
    } catch (e) {
      console.warn("[PhantasyPhysics] destroy localTransform failed", e);
    }
    if (mass > 0 || disableDeactivation) {
      rigidBody.setActivationState(4);
    }
    this._rbStates.set(this.ptrOf(rigidBody), { rigidBody, motionState });
    return { body: rigidBody, motionState };
  }
  addRigidBody(body, collisionGroup, collisionMask) {
    if (!this.world) {
      return;
    }
    this.world.addRigidBody(body, collisionGroup, collisionMask);
  }
  removeRigidBody(body) {
    if (!this.world) {
      return;
    }
    this.world.removeRigidBody(body);
  }
  releaseBodyOps(body) {
    const key = this.ptrOf(body);
    const temps = this._opsTemps.get(key);
    if (temps) {
      this._opsTemps.delete(key);
      try {
        this.api.destroy(temps.v);
      } catch {
      }
      try {
        this.api.destroy(temps.v2);
      } catch {
      }
    }
  }
  destroyRigidBody(rigidBody, motionState) {
    if (!rigidBody) {
      return;
    }
    const api = this.api;
    const key = this.ptrOf(rigidBody);
    this.releaseBodyOps(rigidBody);
    const state = this._rbStates.get(key);
    const ms = motionState ?? state?.motionState;
    try {
      api.destroy(rigidBody);
    } catch (e) {
      console.warn("[PhantasyPhysics] destroy rigid body failed", e);
    }
    if (ms) {
      try {
        api.destroy(ms);
      } catch (e) {
        console.warn("[PhantasyPhysics] destroy motionState failed", e);
      }
    }
    this._rbStates.delete(key);
  }
  destroyHandle(handle) {
    if (!handle) {
      return;
    }
    const opsKey = this.ptrOf(handle);
    const temps = this._opsTemps.get(opsKey);
    if (temps) {
      this.releaseBodyOps(handle);
    }
    try {
      this.api.destroy(handle);
    } catch (e) {
      console.warn("[PhantasyPhysics] destroy handle failed", e);
    }
  }
  disposeAllNativeBodies() {
    for (const record of [...this._rawBodies]) {
      const rb = record.rb ?? record.rigidBody;
      if (rb) {
        try {
          this.world?.removeRigidBody(rb);
        } catch {
        }
        try {
          this.api.destroy(rb);
        } catch (e) {
          console.warn("[PhantasyPhysics] destroy raw rigid body failed", e);
        }
      }
      if (record.shape) {
        this.destroyShape(record.shape);
      }
      if (record.motionState) {
        try {
          this.api.destroy(record.motionState);
        } catch (e) {
          console.warn("[PhantasyPhysics] destroy raw motionState failed", e);
        }
      }
    }
    this._rawBodies.length = 0;
    for (const [key, state] of [...this._rbStates.entries()]) {
      try {
        this.world?.removeRigidBody(state.rigidBody);
      } catch {
      }
      this.destroyRigidBody(state.rigidBody, state.motionState);
      this._rbStates.delete(key);
    }
    for (const [key, record] of [...this._compoundChildren.entries()]) {
      this._compoundChildren.delete(key);
      this.destroyShape(record.shape);
    }
  }
  /**
   * 登记绕过 createRigidBody 直接加入世界的原生刚体，保证 destroyPhysics 能完整回收。
   */
  registerRawRigidBody(record) {
    this._rawBodies.push(record);
  }
  getBodyOps(body) {
    const key = this.ptrOf(body);
    const cached = this._opsTemps.get(key);
    if (cached) {
      return cached.ops;
    }
    const api = this.api;
    const rigidBody = body;
    const v = new api.btVector3(0, 0, 0);
    const v2 = new api.btVector3(0, 0, 0);
    const makeVec = (target, vec) => {
      target.setValue(vec.x, vec.y, vec.z);
    };
    const readVec = (getter) => ({ x: getter.x(), y: getter.y(), z: getter.z() });
    const ops = {
      getLinearVelocity: () => readVec(rigidBody.getLinearVelocity()),
      setLinearVelocity: (velocity) => {
        makeVec(v, velocity);
        rigidBody.setLinearVelocity(v);
      },
      getAngularVelocity: () => readVec(rigidBody.getAngularVelocity()),
      setAngularVelocity: (velocity) => {
        makeVec(v, velocity);
        rigidBody.setAngularVelocity(v);
      },
      applyCentralForce: (force) => {
        makeVec(v, force);
        rigidBody.applyCentralForce(v);
      },
      applyCentralImpulse: (impulse) => {
        makeVec(v, impulse);
        rigidBody.applyCentralImpulse(v);
      },
      applyCentralLocalForce: (force) => {
        makeVec(v, force);
        rigidBody.applyCentralLocalForce(v);
      },
      applyTorque: (torque) => {
        makeVec(v, torque);
        rigidBody.applyTorque(v);
      },
      applyLocalTorque: (torque) => {
        makeVec(v, torque);
        rigidBody.applyLocalTorque(v);
      },
      applyTorqueImpulse: (torque) => {
        makeVec(v, torque);
        rigidBody.applyTorqueImpulse(v);
      },
      applyImpulse: (impulse, relativePosition) => {
        makeVec(v, impulse);
        makeVec(v2, relativePosition);
        rigidBody.applyImpulse(v, v2);
      },
      setCollisionFlags: (value) => rigidBody.setCollisionFlags(value),
      getCollisionFlags: () => rigidBody.getCollisionFlags(),
      setRestitution: (value) => rigidBody.setRestitution(value),
      setFriction: (value) => rigidBody.setFriction(value),
      setDamping: (linear, angular) => rigidBody.setDamping(linear, angular),
      setGravity: (gravity) => {
        makeVec(v, gravity);
        rigidBody.setGravity(v);
      },
      setLinearFactor: (factor) => {
        makeVec(v, factor);
        rigidBody.setLinearFactor(v);
      },
      setAngularFactor: (factor) => {
        makeVec(v, factor);
        rigidBody.setAngularFactor(v);
      },
      setCcdMotionThreshold: (threshold) => rigidBody.setCcdMotionThreshold(threshold),
      setCcdSweptSphereRadius: (radius) => rigidBody.setCcdSweptSphereRadius(radius),
      activate: (force) => rigidBody.activate(force ?? true),
      getCollisionShape: () => rigidBody.getCollisionShape()
    };
    this._opsTemps.set(key, { v, v2, ops });
    return ops;
  }
  // ===================== 约束 =====================
  addConstraint(constraint, disableCollisionsBetweenLinkedBodies) {
    if (!this.world) {
      return;
    }
    this.world.addConstraint(constraint, disableCollisionsBetweenLinkedBodies);
  }
  removeConstraint(constraint) {
    if (!this.world) {
      return;
    }
    this.world.removeConstraint(constraint);
  }
  getConstraintCount() {
    if (!this.world) {
      return 0;
    }
    return this.world.getNumConstraints();
  }
  getConstraint(index) {
    if (!this.world) {
      return void 0;
    }
    const constraint = this.world.getConstraint(index);
    return constraint ?? void 0;
  }
  /**
   * 约束创建后统一登记到 _constraints（以底层指针为 key），供 disposeAllConstraints 回收。
   */
  trackConstraint(constraint) {
    this._constraints.push({ constraint, ptr: this.ptrOf(constraint) });
    return constraint;
  }
  /**
   * 把可选三分量补成 Ammo btVector3（缺省值语义与旧 CleanConstraints 的 toAmmoV3 一致）。
   */
  toAmmoV3(v, defaultValue = 0) {
    const x = v?.x;
    const y = v?.y;
    const z = v?.z;
    return new this.api.btVector3(
      typeof x !== "undefined" ? x : defaultValue,
      typeof y !== "undefined" ? y : defaultValue,
      typeof z !== "undefined" ? z : defaultValue
    );
  }
  /**
   * 计算 A、B 两刚体的相对约束帧（供 fixed/slider/spring/dof 使用）。
   * 返回的 transformA / transformB 为本次调用创建、由调用方拥有，用完必须 api.destroy；
   * getCenterOfMassTransform()/getWorldTransform()/getOrigin() 返回的是 Ammo 内部视图，不能销毁。
   *
   * center=false 时 B 帧原点直接取 offset；center=true 时 B 帧原点取
   * (A 世界原点 - B 世界原点) / 2 + offset，A 帧为 A 质心系下的 B 世界变换再乘 B 帧。
   */
  getConstraintTransforms(bodyA, bodyB, offset = { x: 0, y: 0, z: 0 }, center = false) {
    const api = this.api;
    const off = { x: 0, y: 0, z: 0, ...offset };
    const offX = off.x ?? 0;
    const offY = off.y ?? 0;
    const offZ = off.z ?? 0;
    const transformB = new api.btTransform();
    transformB.setIdentity();
    let invA;
    let rel;
    try {
      if (!center) {
        const offVec = new api.btVector3(offX, offY, offZ);
        try {
          transformB.setOrigin(offVec);
        } finally {
          api.destroy(offVec);
        }
      } else {
        const originA = bodyA.getWorldTransform().getOrigin();
        const originB = bodyB.getWorldTransform().getOrigin();
        const centerVec = new api.btVector3(
          (originA.x() - originB.x()) / 2 + offX,
          (originA.y() - originB.y()) / 2 + offY,
          (originA.z() - originB.z()) / 2 + offZ
        );
        try {
          transformB.setOrigin(centerVec);
        } finally {
          api.destroy(centerVec);
        }
      }
      invA = bodyA.getCenterOfMassTransform().inverse();
      const worldB = bodyB.getWorldTransform();
      rel = invA.op_mul(worldB);
      const transformA = rel.op_mul(transformB);
      return { transformA, transformB };
    } catch (error) {
      api.destroy(transformB);
      throw error;
    } finally {
      if (rel) {
        api.destroy(rel);
      }
      if (invA) {
        api.destroy(invA);
      }
    }
  }
  createConstraint(definition) {
    const api = this.api;
    const bodyA = definition.bodyA;
    const bodyB = definition.bodyB;
    switch (definition.type) {
      case "pointToPoint": {
        const { pivotA, pivotB } = definition.config;
        const pA = new api.btVector3(pivotA?.x || 0, pivotA?.y || 0, pivotA?.z || 0);
        const pB = new api.btVector3(pivotB?.x || 0, pivotB?.y || 0, pivotB?.z || 0);
        try {
          const constraint = new api.btPoint2PointConstraint(bodyA, bodyB, pA, pB);
          return this.trackConstraint(constraint);
        } finally {
          api.destroy(pA);
          api.destroy(pB);
        }
      }
      case "hinge": {
        const { pivotA, pivotB, axisA, axisB } = definition.config;
        const pA = new api.btVector3(pivotA?.x || 0, pivotA?.y || 0, pivotA?.z || 0);
        const pB = new api.btVector3(pivotB?.x || 0, pivotB?.y || 0, pivotB?.z || 0);
        const aA = new api.btVector3(axisA?.x || 0, axisA?.y || 0, axisA?.z || 0);
        const aB = new api.btVector3(axisB?.x || 0, axisB?.y || 0, axisB?.z || 0);
        try {
          const constraint = new api.btHingeConstraint(bodyA, bodyB, pA, pB, aA, aB, true);
          return this.trackConstraint(constraint);
        } finally {
          api.destroy(pA);
          api.destroy(pB);
          api.destroy(aA);
          api.destroy(aB);
        }
      }
      case "fixed": {
        const transforms = this.getConstraintTransforms(bodyA, bodyB);
        try {
          transforms.transformA.setRotation(bodyA.getWorldTransform().getRotation());
          transforms.transformB.setRotation(bodyB.getWorldTransform().getRotation());
          const constraint = new api.btFixedConstraint(
            bodyA,
            bodyB,
            transforms.transformA,
            transforms.transformB
          );
          return this.trackConstraint(constraint);
        } finally {
          api.destroy(transforms.transformA);
          api.destroy(transforms.transformB);
        }
      }
      case "slider": {
        const cfg = definition.config;
        const transforms = this.getConstraintTransforms(bodyA, bodyB);
        try {
          const frameA = cfg.frameA ?? {};
          const frameB = cfg.frameB ?? {};
          const rotationA = transforms.transformA.getRotation();
          rotationA.setEulerZYX(frameA.x || 0, frameA.y || 0, frameA.z || 0);
          transforms.transformA.setRotation(rotationA);
          const rotationB = transforms.transformB.getRotation();
          rotationB.setEulerZYX(frameB.x || 0, frameB.y || 0, frameB.z || 0);
          transforms.transformB.setRotation(rotationB);
          const constraint = new api.btSliderConstraint(
            bodyA,
            bodyB,
            transforms.transformA,
            transforms.transformB,
            true
          );
          constraint.setLowerLinLimit(cfg.linearLowerLimit ?? 0);
          constraint.setUpperLinLimit(cfg.linearUpperLimit ?? 0);
          constraint.setLowerAngLimit(cfg.angularLowerLimit ?? 0);
          constraint.setUpperAngLimit(cfg.angularUpperLimit ?? 0);
          return this.trackConstraint(constraint);
        } finally {
          api.destroy(transforms.transformA);
          api.destroy(transforms.transformB);
        }
      }
      case "spring": {
        const cfg = definition.config;
        const transforms = this.getConstraintTransforms(bodyA, bodyB, cfg.offset ?? { x: 0, y: 0, z: 0 }, cfg.center ?? false);
        try {
          const constraint = new api.btGeneric6DofSpringConstraint(
            bodyA,
            bodyB,
            transforms.transformA,
            transforms.transformB,
            true
          );
          const tmp = new api.btVector3(0, 0, 0);
          try {
            const lll = cfg.linearLowerLimit;
            tmp.setValue(lll?.x || 0, lll?.y || 0, lll?.z || 0);
            constraint.setLinearLowerLimit(tmp);
            const lul = cfg.linearUpperLimit;
            tmp.setValue(lul?.x || 0, lul?.y || 0, lul?.z || 0);
            constraint.setLinearUpperLimit(tmp);
            if (cfg.angularLock ?? false) {
              tmp.setValue(0, 0, 0);
              constraint.setAngularLowerLimit(tmp);
              constraint.setAngularUpperLimit(tmp);
            } else {
              const all = cfg.angularLowerLimit;
              const aul = cfg.angularUpperLimit;
              tmp.setValue(
                all?.x ?? -Math.PI,
                all?.y ?? -Math.PI,
                all?.z ?? -Math.PI
              );
              constraint.setAngularLowerLimit(tmp);
              tmp.setValue(
                aul?.x ?? Math.PI,
                aul?.y ?? Math.PI,
                aul?.z ?? Math.PI
              );
              constraint.setAngularUpperLimit(tmp);
            }
          } finally {
            api.destroy(tmp);
          }
          const enableSpring = cfg.enableSpring ?? true;
          const stiffness = cfg.stiffness ?? 50;
          const damping = cfg.damping ?? 0.01;
          for (let i = 0; i < 3; i++) {
            constraint.enableSpring(i, enableSpring);
            constraint.setStiffness(i, stiffness);
            constraint.setDamping(i, damping);
          }
          return this.trackConstraint(constraint);
        } finally {
          api.destroy(transforms.transformA);
          api.destroy(transforms.transformB);
        }
      }
      case "coneTwist": {
        const cfg = definition.config;
        const rbAFrame = new api.btTransform();
        const rbBFrame = new api.btTransform();
        try {
          rbAFrame.setIdentity();
          rbAFrame.getOrigin().setValue(cfg.frameA?.x || 0, cfg.frameA?.y || 0, cfg.frameA?.z || 0);
          rbBFrame.setIdentity();
          rbBFrame.getOrigin().setValue(cfg.frameB?.x || 0, cfg.frameB?.y || 0, cfg.frameB?.z || 0);
          const constraint = new api.btConeTwistConstraint(bodyB, bodyA, rbAFrame, rbBFrame);
          constraint.setAngularOnly(true);
          return this.trackConstraint(constraint);
        } finally {
          api.destroy(rbAFrame);
          api.destroy(rbBFrame);
        }
      }
      case "dof": {
        const cfg = definition.config;
        const transforms = this.getConstraintTransforms(bodyA, bodyB, cfg.offset ?? { x: 0, y: 0, z: 0 }, cfg.center ?? false);
        try {
          const constraint = new api.btGeneric6DofConstraint(
            bodyA,
            bodyB,
            transforms.transformA,
            transforms.transformB,
            true
          );
          const lll = this.toAmmoV3(cfg.linearLowerLimit);
          const lul = this.toAmmoV3(cfg.linearUpperLimit);
          const all = this.toAmmoV3(cfg.angularLowerLimit, -Math.PI);
          const aul = this.toAmmoV3(cfg.angularUpperLimit, Math.PI);
          try {
            constraint.setLinearLowerLimit(lll);
            constraint.setLinearUpperLimit(lul);
            constraint.setAngularLowerLimit(all);
            constraint.setAngularUpperLimit(aul);
          } finally {
            api.destroy(lll);
            api.destroy(lul);
            api.destroy(all);
            api.destroy(aul);
          }
          return this.trackConstraint(constraint);
        } finally {
          api.destroy(transforms.transformA);
          api.destroy(transforms.transformB);
        }
      }
      case "sphericalConeRod": {
        const cfg = definition.config;
        const pA = new api.btVector3(cfg.pivotA.x, cfg.pivotA.y, cfg.pivotA.z);
        const pB = new api.btVector3(cfg.pivotB.x, cfg.pivotB.y, cfg.pivotB.z);
        const temporaries = [pA, pB];
        try {
          const constraint = new api.btSphericalConeRodConstraint(bodyA, bodyB, pA, pB, cfg.length);
          const applyCone = (sideA, cone) => {
            if (!cone) return;
            const axis = new api.btVector3(cone.axis.x, cone.axis.y, cone.axis.z);
            temporaries.push(axis);
            if (sideA) {
              constraint.setConeLimitA(cone.enabled !== false, axis, cone.halfAngle);
              constraint.setConeHardLimitEnabledA(cone.hardLimitEnabled !== false);
              constraint.setConeSoftCenteringEnabledA(cone.softCenteringEnabled !== false);
            } else {
              constraint.setConeLimitB(cone.enabled !== false, axis, cone.halfAngle);
              constraint.setConeHardLimitEnabledB(cone.hardLimitEnabled !== false);
              constraint.setConeSoftCenteringEnabledB(cone.softCenteringEnabled !== false);
            }
          };
          applyCone(true, cfg.coneA);
          applyCone(false, cfg.coneB);
          if (cfg.swingDamping !== void 0) {
            constraint.setSwingDamping(cfg.swingDamping);
          }
          if (cfg.swingCentering !== void 0) {
            constraint.setSwingCentering(cfg.swingCentering);
          }
          return this.trackConstraint(constraint);
        } finally {
          for (const temp of temporaries) {
            api.destroy(temp);
          }
        }
      }
    }
  }
  /** 兼容旧接口：仅创建（不加入世界）点到点约束，等价于 createConstraint({type:'pointToPoint', ...}) */
  createPointToPointConstraint(bodyA, bodyB, pivotA, pivotB) {
    return this.createConstraint({
      type: "pointToPoint",
      bodyA,
      bodyB,
      config: { pivotA, pivotB }
    });
  }
  disposeAllConstraints() {
    const world = this.world;
    const trackedByPtr = /* @__PURE__ */ new Map();
    for (const rec of this._constraints) {
      trackedByPtr.set(rec.ptr, rec.constraint);
    }
    this._constraints.length = 0;
    if (!world) {
      return;
    }
    const liveWrappers = [];
    try {
      const n = world.getNumConstraints();
      for (let i = 0; i < n; i++) {
        const w = world.getConstraint(i);
        if (w) {
          liveWrappers.push(w);
        }
      }
    } catch (e) {
      console.warn("[PhantasyPhysics] enumerate constraints failed", e);
    }
    for (const w of liveWrappers) {
      const ptr = this.ptrOf(w);
      try {
        world.removeConstraint(w);
      } catch (e) {
        console.warn("[PhantasyPhysics] removeConstraint failed", e);
      }
      const original = trackedByPtr.get(ptr);
      try {
        if (original) {
          trackedByPtr.delete(ptr);
          this.api.destroy(original);
        } else {
          this.api.destroy(w);
        }
      } catch (e) {
        console.warn("[PhantasyPhysics] destroy constraint failed", e);
      }
    }
  }
  // ===================== 接触 =====================
  collectContacts() {
    const api = this.api;
    const pairs = [];
    if (!this.world) {
      return pairs;
    }
    const dispatcher = this.world.getDispatcher();
    const count = dispatcher.getNumManifolds();
    for (let i = 0; i < count; i++) {
      const manifold = dispatcher.getManifoldByIndexInternal(i);
      const bodyA = api.castObject(manifold.getBody0(), api.btRigidBody);
      const bodyB = api.castObject(manifold.getBody1(), api.btRigidBody);
      const contacts = [];
      const numContacts = manifold.getNumContacts();
      for (let j = 0; j < numContacts; j++) {
        const pt = manifold.getContactPoint(j);
        const point = pt.get_m_positionWorldOnB();
        const normal = pt.get_m_normalWorldOnB();
        contacts.push({
          distance: pt.getDistance(),
          impulse: pt.getAppliedImpulse(),
          point: { x: point.x(), y: point.y(), z: point.z() },
          normal: { x: normal.x(), y: normal.y(), z: normal.z() }
        });
      }
      if (contacts.length > 0) {
        pairs.push({ bodyA, bodyB, contacts });
      }
    }
    return pairs;
  }
  /**
   * 以代理球对世界执行一次凸扫（convexSweepTest），并读取过滤后的首个命中信息。
   * 回调使用 Ammo 自定义的 btLiftClosestNotMeConvexResultCallback：按 group/mask 过滤，
   * 排除发起体自身、无碰撞响应的物体以及沿接触法线背离运动的命中。
   * @param me 发起扫掠的刚体（作为回调的 me，用于排除自身与 needsResponse 判定）
   * @param radius 代理球半径（有限正数）
   * @param from 扫掠起点（世界坐标）
   * @param to 扫掠终点（世界坐标）
   * @param collisionGroup 回调碰撞组
   * @param collisionMask 回调碰撞掩码
   * @param allowedPenetration 允许穿透量；缺省取世界的 allowedCcdPenetration
   * @returns 命中结果；未命中时 hit 为 false、fraction 为 1
   * @throws Error 世界未初始化时抛出
   * @throws RangeError 半径、起终点坐标或允许穿透量非法时抛出
   */
  sweepConvexSphere(me, radius, from, to, collisionGroup, collisionMask, allowedPenetration) {
    if (!this.world) {
      throw new Error("AmmoBackend is not initialized or has been disposed");
    }
    if (!Number.isFinite(radius) || radius <= 0) {
      throw new RangeError("[AmmoBackend] sweepConvexSphere: radius must be a finite positive number, got " + radius);
    }
    for (const value of [from.x, from.y, from.z, to.x, to.y, to.z]) {
      if (!Number.isFinite(value)) {
        throw new RangeError("[AmmoBackend] sweepConvexSphere: from/to coordinates must be finite numbers");
      }
    }
    if (allowedPenetration !== void 0 && (!Number.isFinite(allowedPenetration) || allowedPenetration < 0)) {
      throw new RangeError("[AmmoBackend] sweepConvexSphere: allowedPenetration must be a finite non-negative number, got " + allowedPenetration);
    }
    const api = this.api;
    const world = this.world;
    const dispatcher = world.getDispatcher();
    const sphere = new api.btSphereShape(radius);
    const fromTransform = new api.btTransform();
    const toTransform = new api.btTransform();
    const fromVec = new api.btVector3(from.x, from.y, from.z);
    const toVec = new api.btVector3(to.x, to.y, to.z);
    fromTransform.setIdentity();
    toTransform.setIdentity();
    fromTransform.setOrigin(fromVec);
    toTransform.setOrigin(toVec);
    const penetration = allowedPenetration ?? world.getDispatchInfo().get_m_allowedCcdPenetration();
    const callback = new api.btLiftClosestNotMeConvexResultCallback(me, fromVec, toVec, dispatcher);
    callback.m_collisionFilterGroup = collisionGroup;
    callback.m_collisionFilterMask = collisionMask;
    callback.m_allowedPenetration = penetration;
    try {
      world.convexSweepTest(sphere, fromTransform, toTransform, callback, penetration);
      if (!callback.hasHit()) {
        return {
          hit: false,
          fraction: 1,
          hitCollisionFlags: 0,
          hitPointWorld: { x: 0, y: 0, z: 0 },
          hitNormalWorld: { x: 0, y: 0, z: 0 }
        };
      }
      const hitCollisionObject = callback.m_hitCollisionObject;
      const hitCollisionFlags = hitCollisionObject.getCollisionFlags();
      const hitRigidBody = api.castObject(hitCollisionObject, api.btRigidBody);
      const hitPoint = callback.m_hitPointWorld;
      const hitNormal = callback.m_hitNormalWorld;
      return {
        hit: true,
        fraction: callback.m_closestHitFraction,
        hitObject: hitRigidBody.threeObject,
        hitCollisionFlags,
        hitPointWorld: { x: hitPoint.x(), y: hitPoint.y(), z: hitPoint.z() },
        hitNormalWorld: { x: hitNormal.x(), y: hitNormal.y(), z: hitNormal.z() }
      };
    } finally {
      api.destroy(callback);
      api.destroy(sphere);
      api.destroy(fromVec);
      api.destroy(toVec);
      api.destroy(fromTransform);
      api.destroy(toTransform);
    }
  }
  // ===================== 调试 =====================
  createDebugDrawer(scene) {
    if (!this.world) {
      return null;
    }
    return new DebugDrawer(scene, this.world, this.api, {});
  }
  setDebugDrawer(drawer) {
    if (!this.world) {
      return;
    }
    this.world.setDebugDrawer(drawer);
  }
  debugDrawWorld() {
    if (!this.world) {
      return;
    }
    this.world.debugDrawWorld();
  }
  getNativeApi() {
    return this.api;
  }
  // ===================== 生命周期 =====================
  dispose() {
    if (this.disposed) {
      return;
    }
    this.disposed = true;
    for (const rope of [...this._softRopes]) {
      try {
        this.removeSoftRope(rope);
      } catch (e) {
        console.warn("[PhantasyPhysics] dispose soft rope failed", e);
      }
    }
    try {
      this.disposeAllConstraints();
    } catch (e) {
      console.warn("[PhantasyPhysics] dispose constraints failed", e);
    }
    try {
      this.disposeAllNativeBodies();
    } catch (e) {
      console.warn("[PhantasyPhysics] dispose bodies failed", e);
    }
    for (const [key, temps] of [...this._opsTemps.entries()]) {
      this._opsTemps.delete(key);
      try {
        this.api.destroy(temps.v);
      } catch {
      }
      try {
        this.api.destroy(temps.v2);
      } catch {
      }
    }
    if (this.world) {
      try {
        this.api.destroy(this.world);
      } catch (e) {
        console.warn("[PhantasyPhysics] destroy world failed", e);
      }
    }
    this.world = void 0;
    this.softWorld = void 0;
    if (this.core) {
      const core = this.core;
      const destroyKey = (key) => {
        const v = core[key];
        if (v) {
          try {
            this.api.destroy(v);
          } catch (e) {
            console.warn(`[PhantasyPhysics] destroy core ${key} failed`, e);
          }
          delete core[key];
        }
      };
      destroyKey("softBodySolver");
      destroyKey("solver");
      destroyKey("broadphase");
      destroyKey("dispatcher");
      destroyKey("collisionConfiguration");
      destroyKey("gravity");
    }
    this.core = void 0;
    this._rbStates.clear();
    this._compoundChildren.clear();
    this._constraints.length = 0;
  }
};

// PhantasyPhysics/src/backend/ammo/AmmoLoader.ts
function isAmmoApi(candidate) {
  if (typeof candidate !== "object" && typeof candidate !== "function" || candidate === null) {
    return false;
  }
  const btVector3 = Reflect.get(candidate, "btVector3");
  const btTransform = Reflect.get(candidate, "btTransform");
  const destroy = Reflect.get(candidate, "destroy");
  return typeof btVector3 === "function" && typeof btTransform === "function" && typeof destroy === "function";
}
var AmmoLoader = class {
  options;
  _api;
  _apiPromise;
  _lastScriptUrl;
  constructor(options) {
    this.options = options;
  }
  /** 当前已加载的 Ammo API；未加载完成时为 undefined */
  getApi() {
    return this._api;
  }
  /** 解析将要加载的脚本 URL（供诊断/测试） */
  getScriptUrl() {
    if (this.options.scriptUrl) {
      return this.options.scriptUrl;
    }
    const base = (this.options.basePath || "").replace(/\/+$/, "");
    const supportsWasm = !this.options.forceAsmJs && typeof WebAssembly !== "undefined";
    const fileName = supportsWasm ? "ammo.wasm.js" : "ammo.js";
    return `${base}/${fileName}`;
  }
  async load() {
    const api = await this.loadApi();
    const backend = new AmmoBackend(api);
    return backend;
  }
  async loadApi() {
    if (this._api) {
      return this._api;
    }
    if (!this._apiPromise) {
      const promise = this.doLoadApi();
      this._apiPromise = promise;
      promise.catch(() => {
        if (this._apiPromise === promise) {
          this._apiPromise = void 0;
        }
      });
    }
    return this._apiPromise;
  }
  async doLoadApi() {
    let factory;
    if (this.options.factory) {
      factory = this.options.factory;
    } else {
      const url = this.getScriptUrl();
      this._lastScriptUrl = url;
      const loadScript = this.options.loadScript ?? ((scriptUrl) => this.injectScript(scriptUrl));
      await loadScript(url);
      const globalObject = globalThis;
      const candidate = globalObject.Ammo;
      if (!candidate) {
        throw new Error(`Ammo factory function was not found on globalThis after loading ${url}`);
      }
      factory = candidate;
    }
    let result;
    try {
      result = await factory();
    } catch (e) {
      throw new Error(`Failed to initialize Ammo API${this._lastScriptUrl ? ` from ${this._lastScriptUrl}` : ""}: ${e instanceof Error ? e.message : String(e)}`);
    }
    const validator = this.options.validate ?? ((candidate) => isAmmoApi(candidate));
    if (!validator(result)) {
      throw new Error(`Ammo API validation failed${this._lastScriptUrl ? ` for ${this._lastScriptUrl}` : ""}`);
    }
    this._api = result;
    return result;
  }
  injectScript(url) {
    const doc = typeof document === "undefined" ? void 0 : document;
    if (!doc || typeof doc.createElement !== "function" || !doc.head) {
      return Promise.reject(new Error(`Cannot load Ammo script "${url}": document is unavailable. Pass options.loadScript or options.factory in non-browser environments.`));
    }
    return new Promise((resolve, reject) => {
      const script = doc.createElement("script");
      const cleanup = () => {
        script.onload = null;
        script.onerror = null;
      };
      script.async = true;
      script.src = url;
      script.onload = () => {
        cleanup();
        resolve();
      };
      script.onerror = () => {
        cleanup();
        reject(new Error(`Failed to load Ammo script: ${url}`));
      };
      doc.head.appendChild(script);
    });
  }
};

// PhantasyPhysics/src/ammo-custom-build/AmmoDna.ts
function assertHandle(handle, what) {
  if (!handle) {
    throw new Error(`AmmoDna: ${what} failed (0 handle)`);
  }
}
var AmmoDnaWriter = class {
  constructor(ammo) {
    this.ammo = ammo;
    this.handle = ammo._ammo_dna_writer_create();
    assertHandle(this.handle, "writer_create");
  }
  ammo;
  handle;
  start() {
    this.ammo._ammo_dna_writer_start(this.handle);
    return this;
  }
  writeShape(shape) {
    this.ammo._ammo_dna_writer_write_shape(this.handle, shape.ptr);
    return this;
  }
  /** 必须先写 shape；C++ 侧会自动先写 body 的 collisionShape。 */
  writeBody(body) {
    this.ammo._ammo_dna_writer_write_body(this.handle, body.ptr);
    return this;
  }
  /** compound 的 child 会被递归写入。 */
  writeCompound(shape) {
    this.ammo._ammo_dna_writer_write_compound(this.handle, shape.ptr);
    return this;
  }
  /** flags bit0 = 同时写 constraints（要求 body 先写进同一 scene）。 */
  writeScene(world, flags = 0) {
    this.ammo._ammo_dna_writer_write_scene(this.handle, world.ptr, flags);
    return this;
  }
  finish() {
    this.ammo._ammo_dna_writer_finish(this.handle);
    const ptr = this.ammo._ammo_dna_writer_buffer(this.handle);
    const size = this.ammo._ammo_dna_writer_size(this.handle);
    if (!ptr || size <= 0) {
      throw new Error("AmmoDna: writer produced an empty buffer");
    }
    return this.ammo.HEAPU8.slice(ptr, ptr + size);
  }
  dispose() {
    if (this.handle) {
      this.ammo._ammo_dna_writer_destroy(this.handle);
      this.handle = 0;
    }
  }
};
function exportScene(ammo, world, flags = 0) {
  const w = new AmmoDnaWriter(ammo);
  try {
    return w.start().writeScene(world, flags).finish();
  } finally {
    w.dispose();
  }
}

// PhantasyPhysics/src/PhantasyPhysics.ts
import { Box3 as Box32, Matrix4 as Matrix42, Quaternion as Quaternion2, Vector3 as Vector33 } from "three";

// PhantasyPhysics/src/body/PhysicsBody.ts
import { Euler, Quaternion } from "three";

// PhantasyPhysics/src/utils/EventEmitter.ts
var EventEmitter = class {
  _listeners = {};
  on(event, listener) {
    const list = this._listeners[event] ?? [];
    list.push({ fn: listener, once: false });
    this._listeners[event] = list;
    return this;
  }
  once(event, listener) {
    const list = this._listeners[event] ?? [];
    list.push({ fn: listener, once: true });
    this._listeners[event] = list;
    return this;
  }
  off(event, listener) {
    const list = this._listeners[event];
    if (!list) {
      return this;
    }
    const next = list.filter((record) => record.fn !== listener);
    if (next.length > 0) {
      this._listeners[event] = next;
    } else {
      this._listeners[event] = void 0;
    }
    return this;
  }
  removeListener(event, listener) {
    return this.off(event, listener);
  }
  removeAllListeners(event) {
    if (typeof event === "undefined") {
      this._listeners = {};
    } else {
      this._listeners[event] = void 0;
    }
    return this;
  }
  listenerCount(event) {
    return this._listeners[event]?.length ?? 0;
  }
  emit(event, ...args) {
    const list = this._listeners[event];
    if (!list || list.length === 0) {
      return false;
    }
    const snapshot = [...list];
    for (const record of snapshot) {
      if (record.once) {
        this.off(event, record.fn);
      }
      record.fn(...args);
    }
    return true;
  }
};

// PhantasyPhysics/src/body/PhysicsBody.ts
var DEFAULT_CUSTOM_CCD_COLLISION_GROUP = 8;
var DEFAULT_CUSTOM_CCD_COLLISION_MASK = 3;
var DEFAULT_CUSTOM_CCD_MOTION_THRESHOLD_FACTOR = 0.5;
var PhysicsBody = class {
  physics;
  /** 原生刚体句柄（Ammo 后端为 btRigidBody；保留为逃生口）。销毁后该引用失效，用 destroyed 判断是否已销毁。 */
  ammo;
  /** 刚体是否已被 PhantasyPhysics 销毁；销毁后保留 ammo 引用用于兼容旧访问，但不得再对其调用原生方法 */
  destroyed = false;
  /** 自定义 CCD 配置；undefined 表示未启用；启用后由 PhantasyPhysics 每步扫掠并在命中时夹紧位姿 */
  customCcd;
  ptr;
  body;
  ignoreScale = false;
  isSoftBody = false;
  offset = { x: 0, y: 0, z: 0 };
  name;
  errors = [];
  checkCollisions = false;
  impact = [];
  breakable = false;
  fractureImpulse = 1;
  didUpdate = false;
  skipUpdate = false;
  _emitUpdateEvents = false;
  _needUpdate = false;
  tmpEuler = new Euler();
  tmpQuaternion = new Quaternion();
  eventEmitter = new EventEmitter();
  _collisionHandlers = [];
  constructor(physics, nativeBody) {
    this.physics = physics;
    this.ammo = nativeBody;
    this.name = nativeBody.name ?? "";
  }
  get ops() {
    return this.physics.backend.getBodyOps(this.ammo);
  }
  get needUpdate() {
    return this._needUpdate;
  }
  set needUpdate(need) {
    if (!need && this._needUpdate) {
      this.didUpdate = true;
    }
    this._needUpdate = need;
  }
  onUpdateEvent(updateCallback, once = false) {
    this._emitUpdateEvents = true;
    if (once) {
      this.eventEmitter.once("update", updateCallback);
    } else {
      this.eventEmitter.on("update", updateCallback);
    }
  }
  get on() {
    return {
      update: (updateCallback) => this.onUpdateEvent(updateCallback),
      collision: (collisionCallback) => this.onCollision(collisionCallback)
    };
  }
  get once() {
    return {
      update: (updateCallback) => this.onUpdateEvent(updateCallback, true)
    };
  }
  onCollision(collisionCallback) {
    this.checkCollisions = true;
    const handler = (data) => {
      const { bodies, event } = data;
      if (bodies[0]?.name === this.name) {
        collisionCallback(bodies[1], event);
      } else if (bodies[1]?.name === this.name) {
        collisionCallback(bodies[0], event);
      }
    };
    this._collisionHandlers.push(handler);
    this.physics.collisionEvents.on("collision", handler);
  }
  /** 由 PhantasyPhysics 销毁该 body 时调用，解绑所有碰撞事件监听 */
  _detach() {
    for (const handler of this._collisionHandlers) {
      this.physics.collisionEvents.off("collision", handler);
    }
    this._collisionHandlers = [];
    this.eventEmitter.removeAllListeners();
  }
  /** headless 模式：先把物理变换取到 worldTransform */
  transform() {
    const t = this.physics.worldTransform;
    const motionState = this.ammo.getMotionState();
    if (motionState) {
      motionState.getWorldTransform(t);
    }
  }
  /** headless 模式：把 worldTransform 写回物理体 */
  refresh() {
    const t = this.physics.worldTransform;
    const motionState = this.ammo.getMotionState();
    if (motionState) {
      motionState.setWorldTransform(t);
    }
  }
  setRotation(x, y, z) {
    const e = this.tmpEuler.set(x, y, z);
    const q = this.tmpQuaternion.set(0, 0, 0, 1);
    q.setFromEuler(e);
    const t = this.physics.worldTransform;
    const rotation = t.getRotation();
    rotation.setValue(q.x, q.y, q.z, q.w);
    t.setRotation(rotation);
  }
  get rotation() {
    const t = this.physics.worldTransform;
    const ammoQuat = t.getRotation();
    let q1 = this.tmpQuaternion.set(ammoQuat.x(), ammoQuat.y(), ammoQuat.z(), ammoQuat.w());
    if (q1.w > 1) {
      q1 = q1.normalize();
    }
    const angle = 2 * Math.acos(q1.w);
    const s = Math.sqrt(Math.max(0, 1 - q1.w * q1.w));
    let x;
    let y;
    let z;
    if (s < 1e-3) {
      x = q1.x;
      y = q1.y;
      z = q1.z;
    } else {
      x = q1.x / s;
      y = q1.y / s;
      z = q1.z / s;
    }
    return { x: x * angle, y: y * angle, z: z * angle };
  }
  get quaternion() {
    const t = this.physics.worldTransform;
    const q = t.getRotation();
    return { x: q.x(), y: q.y(), z: q.z(), w: q.w() };
  }
  setPosition(x, y, z) {
    const t = this.physics.worldTransform;
    t.getOrigin().setValue(x, y, z);
  }
  get position() {
    const t = this.physics.worldTransform;
    const origin = t.getOrigin();
    return { x: origin.x(), y: origin.y(), z: origin.z() };
  }
  get velocity() {
    return this.ops.getLinearVelocity();
  }
  get angularVelocity() {
    return this.ops.getAngularVelocity();
  }
  setVelocity(x, y, z) {
    this.ops.setLinearVelocity({ x, y, z });
  }
  setVelocityX(value) {
    const v = this.velocity;
    this.ops.setLinearVelocity({ x: value, y: v.y, z: v.z });
  }
  setVelocityY(value) {
    const v = this.velocity;
    this.ops.setLinearVelocity({ x: v.x, y: value, z: v.z });
  }
  setVelocityZ(value) {
    const v = this.velocity;
    this.ops.setLinearVelocity({ x: v.x, y: v.y, z: value });
  }
  setAngularVelocity(x, y, z) {
    this.ops.setAngularVelocity({ x, y, z });
  }
  setAngularVelocityX(value) {
    const v = this.angularVelocity;
    this.ops.setAngularVelocity({ x: value, y: v.y, z: v.z });
  }
  setAngularVelocityY(value) {
    const v = this.angularVelocity;
    this.ops.setAngularVelocity({ x: v.x, y: value, z: v.z });
  }
  setAngularVelocityZ(value) {
    const v = this.angularVelocity;
    this.ops.setAngularVelocity({ x: v.x, y: v.y, z: value });
  }
  /** 与 enable3d 保持一致：applyForce 实际调用 applyCentralImpulse */
  applyForce(x, y, z) {
    this.ops.applyCentralImpulse({ x, y, z });
  }
  applyForceX(value) {
    this.ops.applyCentralImpulse({ x: value, y: 0, z: 0 });
  }
  applyForceY(value) {
    this.ops.applyCentralImpulse({ x: 0, y: value, z: 0 });
  }
  applyForceZ(value) {
    this.ops.applyCentralImpulse({ x: 0, y: 0, z: value });
  }
  applyCentralForce(x, y, z) {
    this.ops.applyCentralForce({ x, y, z });
  }
  applyCentralImpulse(x, y, z) {
    this.ops.applyCentralImpulse({ x, y, z });
  }
  applyCentralLocalForce(x, y, z) {
    this.ops.applyCentralLocalForce({ x, y, z });
  }
  applyImpulse(impulse, relativePosition) {
    this.ops.applyImpulse(
      { x: impulse?.x || 0, y: impulse?.y || 0, z: impulse?.z || 0 },
      { x: relativePosition?.x || 0, y: relativePosition?.y || 0, z: relativePosition?.z || 0 }
    );
  }
  applyLocalTorque(x, y, z) {
    this.ops.applyLocalTorque({ x, y, z });
  }
  applyTorque(x, y, z) {
    this.ops.applyTorque({ x, y, z });
  }
  applyTorqueImpulse(x, y, z) {
    this.ops.applyTorqueImpulse({ x, y, z });
  }
  setCollisionFlags(value) {
    this.ops.setCollisionFlags(value);
  }
  getCollisionFlags() {
    return this.ops.getCollisionFlags();
  }
  setRestitution(value) {
    this.ops.setRestitution(value);
  }
  setBounciness(value) {
    this.ops.setRestitution(value);
  }
  setFriction(value) {
    this.ops.setFriction(value);
  }
  setDamping(linear, angular) {
    this.ops.setDamping(linear, angular);
  }
  setGravity(x, y, z) {
    this.ops.setGravity({ x, y, z });
  }
  setLinearFactor(x, y, z) {
    this.ops.setLinearFactor({ x, y, z });
  }
  setAngularFactor(x, y, z) {
    this.ops.setAngularFactor({ x, y, z });
  }
  setCcdMotionThreshold(threshold) {
    this.ops.setCcdMotionThreshold(threshold);
  }
  setCcdSweptSphereRadius(radius) {
    this.ops.setCcdSweptSphereRadius(radius);
  }
  /**
   * 启用自定义 CCD：由 PhantasyPhysics 在每次物理步进后对动态刚体执行凸球扫掠，并在命中 TOI 时夹紧位姿。
   * 启用时会关闭 Bullet 内置 CCD（setCcdMotionThreshold(0)），避免简单凸形状被内置路径先行夹紧。
   * @param options 代理球半径（必填，有限正数）、位移阈值、碰撞组/掩码与允许穿透量
   * @throws RangeError 半径、阈值或允许穿透量非法时抛出
   */
  enableCustomCcd(options) {
    if (!Number.isFinite(options.radius) || options.radius <= 0) {
      throw new RangeError("[PhysicsBody] enableCustomCcd: radius must be a finite positive number, got " + options.radius);
    }
    const motionThreshold = options.motionThreshold ?? options.radius * DEFAULT_CUSTOM_CCD_MOTION_THRESHOLD_FACTOR;
    if (!Number.isFinite(motionThreshold) || motionThreshold < 0) {
      throw new RangeError("[PhysicsBody] enableCustomCcd: motionThreshold must be a finite non-negative number, got " + motionThreshold);
    }
    if (options.allowedPenetration !== void 0 && (!Number.isFinite(options.allowedPenetration) || options.allowedPenetration < 0)) {
      throw new RangeError("[PhysicsBody] enableCustomCcd: allowedPenetration must be a finite non-negative number, got " + options.allowedPenetration);
    }
    this.customCcd = {
      radius: options.radius,
      motionThreshold,
      collisionGroup: options.collisionGroup ?? DEFAULT_CUSTOM_CCD_COLLISION_GROUP,
      collisionMask: options.collisionMask ?? DEFAULT_CUSTOM_CCD_COLLISION_MASK,
      allowedPenetration: options.allowedPenetration
    };
    this.setCcdMotionThreshold(0);
  }
  /** 关闭自定义 CCD；不改变速度、位姿，也不恢复 Bullet 内置 CCD 阈值 */
  disableCustomCcd() {
    this.customCcd = void 0;
  }
};

// PhantasyPhysics/src/collision/CollisionEvents.ts
var CollisionEvents = class extends EventEmitter {
  addCollider(object1, object2, eventCallback) {
    if (!object1?.body || !object2?.body) {
      return;
    }
    object1.body.checkCollisions = true;
    object2.body.checkCollisions = true;
    this.on("collision", (data) => {
      const { bodies, event } = data;
      if (bodies[0]?.name && bodies[1]?.name && object1?.name && object2?.name) {
        if (bodies[0].name === object1.name && bodies[1].name === object2.name) {
          eventCallback(event);
        } else if (bodies[1].name === object1.name && bodies[0].name === object2.name) {
          eventCallback(event);
        }
      }
    });
  }
};

// PhantasyPhysics/src/constraints/Constraints.ts
function completeVector(v, fallback = 0) {
  return {
    x: v?.x ?? fallback,
    y: v?.y ?? fallback,
    z: v?.z ?? fallback
  };
}
var DEFAULT_HINGE_AXIS = { x: 1, y: 0, z: 0 };
function assertNonNegativeFiniteSwingValue(name, value) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`[Constraints] sphericalConeRod ${name} \u5FC5\u987B\u662F\u6709\u9650\u4E14 >= 0 \u7684\u6570\u5B57\uFF0C\u6536\u5230: ${value}`);
  }
}
function resolveHingeAxis(v) {
  const axis = completeVector(v);
  if (axis.x === 0 && axis.y === 0 && axis.z === 0) {
    return { ...DEFAULT_HINGE_AXIS };
  }
  return axis;
}
var savedOneWayModes = /* @__PURE__ */ new WeakMap();
var Constraints = class {
  constructor(physics) {
    this.physics = physics;
  }
  physics;
  get addConstraints() {
    return {
      lock: (bodyA, bodyB, disableCollisionsBetweenLinkedBodies) => this.lock(bodyA, bodyB, disableCollisionsBetweenLinkedBodies),
      fixed: (bodyA, bodyB, disableCollisionsBetweenLinkedBodies) => this.fixed(bodyA, bodyB, disableCollisionsBetweenLinkedBodies),
      pointToPoint: (bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies) => this.pointToPoint(bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies),
      hinge: (bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies) => this.hinge(bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies),
      slider: (bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies) => this.slider(bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies),
      spring: (bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies) => this.spring(bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies),
      coneTwist: (bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies) => this.coneTwist(bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies),
      dof: (bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies) => this.dof(bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies),
      sphericalConeRod: (bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies) => this.sphericalConeRod(bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies)
    };
  }
  /** 把后端按定义创建好的具体 Ammo 约束加入世界并原样返回 */
  register(constraint, disableCollisionsBetweenLinkedBodies) {
    this.physics.backend.addConstraint(constraint, disableCollisionsBetweenLinkedBodies);
    return constraint;
  }
  /** 锁定两刚体相对全部旋转：等价于角限位上下限均为 0 的 dof */
  lock(bodyA, bodyB, disableCollisionsBetweenLinkedBodies = true) {
    const zero = { x: 0, y: 0, z: 0 };
    return this.dof(
      bodyA,
      bodyB,
      { angularLowerLimit: zero, angularUpperLimit: zero },
      disableCollisionsBetweenLinkedBodies
    );
  }
  /** 固定约束（不接收配置）：保留两刚体世界旋转，位置由相对约束帧给出 */
  fixed(bodyA, bodyB, disableCollisionsBetweenLinkedBodies = true) {
    return this.register(
      this.physics.backend.createConstraint({ type: "fixed", bodyA: bodyA.ammo, bodyB: bodyB.ammo }),
      disableCollisionsBetweenLinkedBodies
    );
  }
  /** 点到点约束：pivotA/pivotB 为两端局部锚点，缺省坐标按 0 处理 */
  pointToPoint(bodyA, bodyB, config = {}, disableCollisionsBetweenLinkedBodies = true) {
    return this.register(
      this.physics.backend.createConstraint({
        type: "pointToPoint",
        bodyA: bodyA.ammo,
        bodyB: bodyB.ammo,
        config: {
          pivotA: completeVector(config.pivotA),
          pivotB: completeVector(config.pivotB)
        }
      }),
      disableCollisionsBetweenLinkedBodies
    );
  }
  /**
   * 铰链约束：pivotA/B 为局部锚点（缺失分量 0）、axisA/B 为局部转轴（缺失分量 0；
   * 未提供或全零时回退 X 轴，避免零轴使 Bullet 约束退化产生 NaN），useReferenceFrameA=true。
   */
  hinge(bodyA, bodyB, config = {}, disableCollisionsBetweenLinkedBodies = true) {
    return this.register(
      this.physics.backend.createConstraint({
        type: "hinge",
        bodyA: bodyA.ammo,
        bodyB: bodyB.ammo,
        config: {
          pivotA: completeVector(config.pivotA),
          pivotB: completeVector(config.pivotB),
          axisA: resolveHingeAxis(config.axisA),
          axisB: resolveHingeAxis(config.axisB)
        }
      }),
      disableCollisionsBetweenLinkedBodies
    );
  }
  /**
   * 滑块约束：frameA/B 的 x/y/z 作为 setEulerZYX 的欧拉角（弧度），缺失按 0；
   * 四个 limit 缺省为 0（上下限相等意味着该轴被锁定）。
   */
  slider(bodyA, bodyB, config = {}, disableCollisionsBetweenLinkedBodies = true) {
    return this.register(
      this.physics.backend.createConstraint({
        type: "slider",
        bodyA: bodyA.ammo,
        bodyB: bodyB.ammo,
        config: {
          frameA: completeVector(config.frameA),
          frameB: completeVector(config.frameB),
          linearLowerLimit: config.linearLowerLimit ?? 0,
          linearUpperLimit: config.linearUpperLimit ?? 0,
          angularLowerLimit: config.angularLowerLimit ?? 0,
          angularUpperLimit: config.angularUpperLimit ?? 0
        }
      }),
      disableCollisionsBetweenLinkedBodies
    );
  }
  /**
   * 六自由度弹簧约束。默认值对齐 enable3d：
   * stiffness=50、damping=0.01、angularLock=false、enableSpring=true、center=false；
   * 线性限位分量缺省 0，角限位分量缺省 -π / +π；angularLock=true 时角限位锁定为 0。
   */
  spring(bodyA, bodyB, config = {}, disableCollisionsBetweenLinkedBodies = true) {
    const angularLock = config.angularLock ?? false;
    return this.register(
      this.physics.backend.createConstraint({
        type: "spring",
        bodyA: bodyA.ammo,
        bodyB: bodyB.ammo,
        config: {
          stiffness: config.stiffness ?? 50,
          damping: config.damping ?? 0.01,
          angularLock,
          enableSpring: config.enableSpring ?? true,
          center: config.center ?? false,
          offset: completeVector(config.offset),
          linearLowerLimit: completeVector(config.linearLowerLimit),
          linearUpperLimit: completeVector(config.linearUpperLimit),
          // angularLock 为 true 时后端会直接使用 0 限位；这里仍补齐为常规缺省值，避免出现 undefined 字段。
          angularLowerLimit: angularLock ? completeVector(config.angularLowerLimit) : completeVector(config.angularLowerLimit, -Math.PI),
          angularUpperLimit: angularLock ? completeVector(config.angularUpperLimit) : completeVector(config.angularUpperLimit, Math.PI)
        }
      }),
      disableCollisionsBetweenLinkedBodies
    );
  }
  /** 锥形扭转约束：frameA/B 的 x/y/z 为局部帧原点（不是欧拉角），缺失按 0；angularOnly=true */
  coneTwist(bodyA, bodyB, config = {}, disableCollisionsBetweenLinkedBodies = true) {
    return this.register(
      this.physics.backend.createConstraint({
        type: "coneTwist",
        bodyA: bodyA.ammo,
        bodyB: bodyB.ammo,
        config: {
          frameA: completeVector(config.frameA),
          frameB: completeVector(config.frameB)
        }
      }),
      disableCollisionsBetweenLinkedBodies
    );
  }
  /**
   * 六自由度约束：offset 为约束帧位置偏移（默认 0），center=true 时以两刚体世界原点差值的一半
   * 加 offset 定位 B 帧；线性限位缺省 0，角限位缺省 -π / +π。
   */
  dof(bodyA, bodyB, config = {}, disableCollisionsBetweenLinkedBodies = true) {
    return this.register(
      this.physics.backend.createConstraint({
        type: "dof",
        bodyA: bodyA.ammo,
        bodyB: bodyB.ammo,
        config: {
          center: config.center ?? false,
          offset: completeVector(config.offset),
          linearLowerLimit: completeVector(config.linearLowerLimit),
          linearUpperLimit: completeVector(config.linearUpperLimit),
          angularLowerLimit: completeVector(config.angularLowerLimit, -Math.PI),
          angularUpperLimit: completeVector(config.angularUpperLimit, Math.PI)
        }
      }),
      disableCollisionsBetweenLinkedBodies
    );
  }
  /**
   * 球面圆锥+定长长杆约束：两个球铰分别位于两端刚体的局部点 pivotA/pivotB，
   * 两球心之间由长度为 length 的双边刚性杆连接；coneA/coneB 分别给出两侧
   * 球面圆锥硬限位（enabled=false 或缺省时不限位该侧；halfAngle=π 时同样视为
   * 退化为球、不建角度行）。该约束支持 setOneWayMode（需 Ammo 20261224-1120+）。
   * 可选 swingDamping/swingCentering 控制摆动阻尼与每侧圆锥归中（省略用 C++ 默认 16/64；0 关闭）。
   */
  sphericalConeRod(bodyA, bodyB, config, disableCollisionsBetweenLinkedBodies = true) {
    return this.register(
      this.physics.backend.createConstraint({
        type: "sphericalConeRod",
        bodyA: bodyA.ammo,
        bodyB: bodyB.ammo,
        config: {
          pivotA: completeVector(config.pivotA),
          pivotB: completeVector(config.pivotB),
          length: config.length,
          coneA: config.coneA,
          coneB: config.coneB,
          swingDamping: config.swingDamping,
          swingCentering: config.swingCentering
        }
      }),
      disableCollisionsBetweenLinkedBodies
    );
  }
  /**
   * 运行期设置球面圆锥+定长杆约束的摆动阻尼与双侧归中参数（下一步物理步生效，无需重建约束、不重置铰点/杆长）。
   * - 只传需要修改的字段；显式传 0 可关闭对应项（关闭阻尼后仅靠归中会持续振荡，关闭归中后仅靠阻尼衰减较慢）。
   * - swingDamping 单位 1/s；swingCentering 单位 1/s²，是“每侧已启用圆锥各一份”的刚度，双侧同时启用时叠加。
   * - 与 C++ setter 不同：TS 侧对负数或非有限数直接抛出 RangeError，尽早暴露调用方错误，避免把 Infinity 等写入约束。
   */
  setSphericalConeRodSwing(constraint, settings) {
    if (settings.swingDamping !== void 0) {
      assertNonNegativeFiniteSwingValue("swingDamping", settings.swingDamping);
      constraint.setSwingDamping(settings.swingDamping);
    }
    if (settings.swingCentering !== void 0) {
      assertNonNegativeFiniteSwingValue("swingCentering", settings.swingCentering);
      constraint.setSwingCentering(settings.swingCentering);
    }
  }
  /** 读取球面圆锥+定长杆约束当前的摆动阻尼（1/s）与每侧归中刚度（1/s²） */
  getSphericalConeRodSwing(constraint) {
    return {
      swingDamping: constraint.getSwingDamping(),
      swingCentering: constraint.getSwingCentering()
    };
  }
  /**
   * 运行期设置约束的单向模式：0=双向，1=A→B（只驱动 B，A 不受反力），2=B→A。
   *
   * 注意：
   * - 只有 Ammo 自定义的单向 P2P 与 SphericalConeRod 约束支持该能力；其他类型约束请勿调用（C++ 侧会归一为 0）；
   * - 求解器每个物理步的 setup 阶段都会重新读取 getOneWayMode()，因此本调用在下一步生效，
   *   无需重建约束，也不会重置 pivot；
   * - 当前 wasm 构建缺少扩展方法时打印警告并返回 false，不抛异常。
   */
  setOneWayMode(constraint, mode) {
    const capable = constraint;
    if (!capable || typeof capable.setOneWayMode !== "function") {
      console.warn("[Constraints] \u5F53\u524D Ammo \u6784\u5EFA\u7F3A\u5C11 setOneWayMode\uFF0C\u65E0\u6CD5\u8BBE\u7F6E\u5355\u5411\u7EA6\u675F\u6A21\u5F0F");
      return false;
    }
    capable.setOneWayMode(mode);
    return true;
  }
  /** 读取约束当前的单向模式；缺少扩展方法或返回非法值时统一回退为 0（双向） */
  getOneWayMode(constraint) {
    const capable = constraint;
    if (!capable || typeof capable.getOneWayMode !== "function") {
      return 0;
    }
    const mode = capable.getOneWayMode();
    return mode === 1 || mode === 2 ? mode : 0;
  }
  /**
   * 开关式切换单向影响（供业务方在自由落体等场景临时关闭、退出后恢复）。
   *
   * - enabled=false：记录当前单向模式（若为 1/2），随后把约束切到 0（双向）。
   *   若约束本来就是双向（0）则不做任何写入，也不记录。
   * - enabled=true：恢复最近一次关闭时记录的单向模式（1/2），然后清除记录。
   *   若从未关闭过（没有记录），保持现状、不做任何操作。
   *
   * 与 setOneWayMode 的配对约束：不要在 setOneWayEnabled(false) 与 (true) 之间直接调用
   * setOneWayMode 改动同一约束，否则恢复时会写回记录时的旧模式。
   */
  setOneWayEnabled(constraint, enabled) {
    const capable = constraint;
    if (!capable || typeof capable.setOneWayMode !== "function" || typeof capable.getOneWayMode !== "function") {
      console.warn("[Constraints] \u5F53\u524D Ammo \u6784\u5EFA\u7F3A\u5C11 setOneWayMode/getOneWayMode\uFF0C\u65E0\u6CD5\u5207\u6362\u5355\u5411\u7EA6\u675F\u5F00\u5173");
      return false;
    }
    if (!enabled) {
      if (!savedOneWayModes.has(constraint)) {
        const current = this.getOneWayMode(constraint);
        if (current !== 0) {
          savedOneWayModes.set(constraint, current);
        }
      }
      if (this.getOneWayMode(constraint) !== 0) {
        capable.setOneWayMode(0);
      }
      return true;
    }
    const saved = savedOneWayModes.get(constraint);
    if (saved === void 0) {
      return true;
    }
    savedOneWayModes.delete(constraint);
    capable.setOneWayMode(saved);
    return true;
  }
};

// PhantasyPhysics/src/factory/Factories.ts
import {
  BoxGeometry,
  CapsuleGeometry,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Line,
  LineBasicMaterial as LineBasicMaterial2,
  MathUtils,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshNormalMaterial,
  MeshPhongMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  MeshToonMaterial,
  PlaneGeometry,
  Points,
  PointsMaterial,
  SphereGeometry,
  TorusGeometry
} from "three";

// PhantasyPhysics/src/objects/ExtendedMesh.ts
import { Mesh, Vector3 as Vector32 } from "three";
var ExtendedMesh = class extends Mesh {
  ptr;
  isExtendedMesh = true;
  isGroup = false;
  vector3 = new Vector32();
  shape;
  body;
  hasBody = false;
  fragmentDepth = 0;
  breakable = false;
  fractureImpulse = 1;
  constructor(geometry, material) {
    super(geometry, material);
    this.name = `object-${this.id}`;
  }
  get world() {
    return { theta: this.worldTheta, phi: this.worldPhi };
  }
  get worldTheta() {
    this.getWorldDirection(this.vector3);
    return Math.atan2(this.vector3.x, this.vector3.z);
  }
  get worldPhi() {
    this.getWorldDirection(this.vector3);
    return Math.acos(this.vector3.y);
  }
};

// PhantasyPhysics/src/factory/Factories.ts
var Factories = class {
  scene;
  isHeadless;
  _defaultMaterial;
  constructor(scene) {
    this.scene = scene;
    this.isHeadless = scene === "headless";
  }
  getDefaultMaterial() {
    if (!this._defaultMaterial) {
      this._defaultMaterial = new MeshLambertMaterial({ color: 13421772 });
    }
    return this._defaultMaterial;
  }
  get make() {
    return {
      plane: (planeConfig = {}, materialConfig = {}) => this.makePlane(planeConfig, materialConfig),
      box: (boxConfig = {}, materialConfig = {}) => this.makeBox(boxConfig, materialConfig),
      sphere: (sphereConfig = {}, materialConfig = {}) => this.makeSphere(sphereConfig, materialConfig),
      capsule: (capsuleConfig = {}, materialConfig = {}) => this.makeCapsule(capsuleConfig, materialConfig),
      cylinder: (cylinderConfig = {}, materialConfig = {}) => this.makeCylinder(cylinderConfig, materialConfig),
      cone: (coneConfig = {}, materialConfig = {}) => this.makeCone(coneConfig, materialConfig),
      torus: (torusConfig = {}, materialConfig = {}) => this.makeTorus(torusConfig, materialConfig),
      extrude: (extrudeConfig, materialConfig = {}) => this.makeExtrude(extrudeConfig, materialConfig)
    };
  }
  get add() {
    return {
      mesh: (mesh) => this.addMesh(mesh),
      existing: (...objects) => this.addExisting(...objects),
      plane: (planeConfig = {}, materialConfig = {}) => this.addPlane(planeConfig, materialConfig),
      box: (boxConfig = {}, materialConfig = {}) => this.addBox(boxConfig, materialConfig),
      ground: (groundConfig = {}, materialConfig = {}) => this.addGround(groundConfig, materialConfig),
      sphere: (sphereConfig = {}, materialConfig = {}) => this.addSphere(sphereConfig, materialConfig),
      capsule: (capsuleConfig = {}, materialConfig = {}) => this.addCapsule(capsuleConfig, materialConfig),
      cylinder: (cylinderConfig = {}, materialConfig = {}) => this.addCylinder(cylinderConfig, materialConfig),
      cone: (coneConfig = {}, materialConfig = {}) => this.addCone(coneConfig, materialConfig),
      torus: (torusConfig = {}, materialConfig = {}) => this.addTorus(torusConfig, materialConfig),
      extrude: (extrudeConfig, materialConfig = {}) => this.addExtrude(extrudeConfig, materialConfig),
      material: (materialConfig = {}) => this.addMaterial(materialConfig)
    };
  }
  addExisting(...objects) {
    if (this.scene === "headless") {
      return;
    }
    this.scene.add(...objects);
  }
  addMesh(mesh) {
    if (Array.isArray(mesh)) {
      for (const m of mesh) {
        this.addExisting(m);
      }
    } else {
      this.addExisting(mesh);
    }
    return this;
  }
  createMesh(geometry, material, position = {}) {
    const { x = 0, y = 0, z = 0 } = position;
    let obj;
    if (material instanceof LineBasicMaterial2) {
      obj = new Line(geometry, material);
    } else if (material instanceof PointsMaterial) {
      obj = new Points(geometry, material);
    } else {
      obj = new ExtendedMesh(geometry, material);
    }
    obj.position.set(x || 0, y || 0, z || 0);
    obj.castShadow = obj.receiveShadow = true;
    return obj;
  }
  makeExtrude(extrudeConfig, materialConfig = {}) {
    const { x, y, z, name, shape, autoCenter = true, breakable = false, ...rest } = extrudeConfig;
    const { depth = 1, bevelEnabled = false, ...options } = rest;
    const extrudeOptions = { depth, bevelEnabled, ...options };
    const geometry = new ExtrudeGeometry(shape, extrudeOptions);
    const material = this.addMaterial(materialConfig);
    const mesh = this.createMesh(geometry, material, { x, y, z });
    if (autoCenter) {
      mesh.geometry.center();
    }
    mesh.name = name || `body_id_${mesh.id}`;
    mesh.shape = "extrude";
    return mesh;
  }
  addExtrude(extrudeConfig, materialConfig = {}) {
    const obj = this.makeExtrude(extrudeConfig, materialConfig);
    this.addExisting(obj);
    return obj;
  }
  makePlane(planeConfig = {}, materialConfig = {}) {
    const { x, y, z, name, breakable = false, ...rest } = planeConfig;
    const geometry = new PlaneGeometry(
      rest.width || 1,
      rest.height || 1,
      rest.widthSegments || 1,
      rest.heightSegments || 1
    );
    const material = this.addMaterial(materialConfig);
    if (!Array.isArray(material)) {
      material.side = DoubleSide;
    }
    const mesh = this.createMesh(geometry, material, { x, y, z });
    mesh.name = name || `body_id_${mesh.id}`;
    mesh.shape = "plane";
    return mesh;
  }
  addPlane(planeConfig = {}, materialConfig = {}) {
    const obj = this.makePlane(planeConfig, materialConfig);
    this.addExisting(obj);
    return obj;
  }
  makeSphere(sphereConfig = {}, materialConfig = {}) {
    const { x, y, z, name, breakable = false, ...rest } = sphereConfig;
    const geometry = new SphereGeometry(
      rest.radius || 1,
      rest.widthSegments || 16,
      rest.heightSegments || 12,
      rest.phiStart || void 0,
      rest.phiLength || void 0,
      rest.thetaStart || void 0,
      rest.thetaLength || void 0
    );
    const material = this.addMaterial(materialConfig);
    const mesh = this.createMesh(geometry, material, { x, y, z });
    mesh.name = name || `body_id_${mesh.id}`;
    mesh.shape = "sphere";
    return mesh;
  }
  addSphere(sphereConfig = {}, materialConfig = {}) {
    const obj = this.makeSphere(sphereConfig, materialConfig);
    this.addExisting(obj);
    return obj;
  }
  makeBox(boxConfig = {}, materialConfig = {}) {
    const { x, y, z, name, breakable = false, ...rest } = boxConfig;
    const geometry = new BoxGeometry(
      rest.width || 1,
      rest.height || 1,
      rest.depth || 1,
      rest.widthSegments || void 0,
      rest.heightSegments || void 0,
      rest.depthSegments || void 0
    );
    const material = this.addMaterial(materialConfig);
    const mesh = this.createMesh(geometry, material, { x, y, z });
    mesh.name = name || `body_id_${mesh.id}`;
    mesh.shape = "box";
    return mesh;
  }
  addBox(boxConfig = {}, materialConfig = {}) {
    const obj = this.makeBox(boxConfig, materialConfig);
    this.addExisting(obj);
    return obj;
  }
  addGround(groundConfig = {}, materialConfig = {}) {
    const obj = this.makeBox(groundConfig, materialConfig);
    obj.rotateX(MathUtils.degToRad(90));
    this.addExisting(obj);
    return obj;
  }
  makeCapsule(capsuleConfig = {}, materialConfig = {}) {
    const { x, y, z, name, breakable = false, ...rest } = capsuleConfig;
    const geometry = new CapsuleGeometry(
      rest.radius || 0.5,
      rest.length || 1,
      rest.capSegments || 4,
      rest.radialSegments || 16
    );
    const material = this.addMaterial(materialConfig);
    const mesh = this.createMesh(geometry, material, { x, y, z });
    mesh.name = name || `body_id_${mesh.id}`;
    mesh.shape = "capsule";
    return mesh;
  }
  addCapsule(capsuleConfig = {}, materialConfig = {}) {
    const obj = this.makeCapsule(capsuleConfig, materialConfig);
    this.addExisting(obj);
    return obj;
  }
  makeCylinder(cylinderConfig = {}, materialConfig = {}) {
    const { x, y, z, name, breakable = false, ...rest } = cylinderConfig;
    const geometry = new CylinderGeometry(
      rest.radiusTop || 1,
      rest.radiusBottom || 1,
      rest.height || 1,
      rest.radiusSegments || void 0,
      rest.heightSegments || void 0,
      rest.openEnded || void 0,
      rest.thetaStart || void 0,
      rest.thetaLength || void 0
    );
    const material = this.addMaterial(materialConfig);
    const mesh = this.createMesh(geometry, material, { x, y, z });
    mesh.name = name || `body_id_${mesh.id}`;
    mesh.shape = "cylinder";
    return mesh;
  }
  addCylinder(cylinderConfig = {}, materialConfig = {}) {
    const obj = this.makeCylinder(cylinderConfig, materialConfig);
    this.addExisting(obj);
    return obj;
  }
  makeCone(coneConfig = {}, materialConfig = {}) {
    const { x, y, z, name, breakable = false, ...rest } = coneConfig;
    const geometry = new ConeGeometry(
      rest.radius || 1,
      rest.height || 1,
      rest.radiusSegments || 8,
      rest.heightSegments || 1,
      rest.openEnded || false,
      rest.thetaStart || 0,
      rest.thetaLength || 2 * Math.PI
    );
    const material = this.addMaterial(materialConfig);
    const mesh = this.createMesh(geometry, material, { x, y, z });
    mesh.name = name || `body_id_${mesh.id}`;
    mesh.shape = "cone";
    return mesh;
  }
  addCone(coneConfig = {}, materialConfig = {}) {
    const obj = this.makeCone(coneConfig, materialConfig);
    this.addExisting(obj);
    return obj;
  }
  makeTorus(torusConfig = {}, materialConfig = {}) {
    const { x, y, z, name, breakable = false, ...rest } = torusConfig;
    const geometry = new TorusGeometry(
      rest.radius || void 0,
      rest.tube || void 0,
      rest.radialSegments || void 0,
      rest.tubularSegments || void 0,
      rest.arc || void 0
    );
    const material = this.addMaterial(materialConfig);
    const mesh = this.createMesh(geometry, material, { x, y, z });
    mesh.name = name || `body_id_${mesh.id}`;
    mesh.shape = "torus";
    return mesh;
  }
  addTorus(torusConfig = {}, materialConfig = {}) {
    const obj = this.makeTorus(torusConfig, materialConfig);
    this.addExisting(obj);
    return obj;
  }
  addMaterial(materialConfig = {}) {
    const type = materialConfig ? Object.keys(materialConfig)[0] : void 0;
    if (this.scene === "headless") {
      return this.getDefaultMaterial();
    }
    let material;
    switch (type) {
      case "basic":
        material = new MeshBasicMaterial(materialConfig.basic);
        break;
      case "normal":
        material = new MeshNormalMaterial(materialConfig.normal);
        break;
      case "standard":
        material = new MeshStandardMaterial(materialConfig.standard);
        break;
      case "lambert":
        material = new MeshLambertMaterial(materialConfig.lambert);
        break;
      case "phong":
        material = new MeshPhongMaterial(materialConfig.phong);
        break;
      case "physical":
        if (typeof materialConfig.physical !== "undefined") {
          material = new MeshPhysicalMaterial(materialConfig.physical);
        } else {
          material = this.getDefaultMaterial();
        }
        break;
      case "toon":
        material = new MeshToonMaterial(materialConfig.toon);
        break;
      case "line":
        material = new LineBasicMaterial2(materialConfig.line);
        break;
      case "points":
        material = new PointsMaterial(materialConfig.points);
        break;
      case "custom":
        material = materialConfig.custom || this.getDefaultMaterial();
        break;
      default:
        material = this.getDefaultMaterial();
        break;
    }
    return material;
  }
};

// PhantasyPhysics/src/shapes/Shapes.ts
var Shapes = class {
  constructor(physics) {
    this.physics = physics;
  }
  physics;
  addPlane(planeConfig = {}, materialConfig = {}) {
    const plane = this.physics.factory.add.plane(planeConfig, materialConfig);
    this.physics.addExisting(plane, planeConfig);
    return plane;
  }
  addSphere(sphereConfig = {}, materialConfig = {}) {
    const sphere = this.physics.factory.add.sphere(sphereConfig, materialConfig);
    this.physics.addExisting(sphere, sphereConfig);
    return sphere;
  }
  addBox(boxConfig = {}, materialConfig = {}) {
    const box = this.physics.factory.add.box(boxConfig, materialConfig);
    this.physics.addExisting(box, boxConfig);
    return box;
  }
  addGround(groundConfig = {}, materialConfig = {}) {
    const ground = this.physics.factory.add.ground(groundConfig, materialConfig);
    const config = { ...groundConfig, mass: 0, collisionFlags: 1 };
    this.physics.addExisting(ground, config);
    return ground;
  }
  addCapsule(capsuleConfig = {}, materialConfig = {}) {
    const capsule = this.physics.factory.add.capsule(capsuleConfig, materialConfig);
    this.physics.addExisting(capsule, capsuleConfig);
    return capsule;
  }
  addCylinder(cylinderConfig = {}, materialConfig = {}) {
    const cylinder = this.physics.factory.add.cylinder(cylinderConfig, materialConfig);
    this.physics.addExisting(cylinder, cylinderConfig);
    return cylinder;
  }
  addCone(coneConfig = {}, materialConfig = {}) {
    const cone = this.physics.factory.add.cone(coneConfig, materialConfig);
    this.physics.addExisting(cone, coneConfig);
    return cone;
  }
  addTorus(torusConfig = {}, materialConfig = {}) {
    const torus = this.physics.factory.add.torus(torusConfig, materialConfig);
    this.physics.addExisting(torus, torusConfig);
    return torus;
  }
  addExtrude(extrudeConfig, materialConfig = {}) {
    const object = this.physics.factory.add.extrude(extrudeConfig, materialConfig);
    object.translateX(1);
    this.physics.addExisting(object);
    return object;
  }
};

// PhantasyPhysics/src/PhantasyPhysics.ts
function isPhysicsBody(value) {
  return "ammo" in value;
}
var SOFT_ROPE_ENDPOINT_GROUND_PENETRATION_THRESHOLD = 0.01;
var SOFT_ROPE_ENDPOINT_GROUND_CONTACT_TOLERANCE = 3e-3;
var SOFT_ROPE_ENDPOINT_GROUND_SWEEP_RADIUS = 0.01;
var SOFT_ROPE_ENDPOINT_GROUND_SWEEP_MARGIN = 0.03;
var SOFT_ROPE_ENDPOINT_GROUND_MIN_NORMAL_Y = 0.5;
var SOFT_ROPE_ENDPOINT_GROUND_ANGULAR_DAMPING = 0.5;
var SOFT_ROPE_ENDPOINT_CCD_THRESHOLD_RATIO = 0.01;
var SOFT_ROPE_ENDPOINT_CCD_MIN_THRESHOLD = 5e-4;
var SOFT_ROPE_ENDPOINT_CCD_MIN_RADIUS = 1e-3;
var SOFT_ROPE_ENDPOINT_BURIAL_SEARCH_HEIGHT = 8;
var PhantasyPhysics = class _PhantasyPhysics {
  /** 当前绑定的 Three.js 场景；无头模式（测试/Worker）为 'headless'，销毁后为 null */
  scene;
  /** 创建时配置的浅拷贝（重力、步进参数、softBodies 等）；之后不再受调用方修改影响 */
  config;
  /** 实际生效的重力向量（已按轴补充默认值 {x:0, y:-9.81, z:0}） */
  gravity;
  /** 是否为无头模式：不依赖渲染场景、不创建调试绘制器，物理行为保持一致 */
  isHeadless;
  /** 物理后端适配器：屏蔽具体物理引擎细节，首期由 Ammo 后端实现 */
  backend;
  /** 原生 Bullet 动力学世界，供业务侧逃生口直接访问；destroyPhysics 后失效 */
  physicsWorld;
  /** 复用的原生变换对象，用于读取/写回运动状态；destroyPhysics 时释放 */
  worldTransform;
  /** 创建 Mesh/Group 并附带物理配置的工厂门面 */
  factory;
  /** 物理形状便捷添加门面（plane/box/ground 等） */
  shapes;
  /** 物理约束门面（当前提供 pointToPoint） */
  constraints;
  /** 碰撞事件中心：保管监听器并派发 start / collision / end 事件 */
  collisionEvents;
  /** 已登记到物理世界的 Three.js 对象列表；释放刚体时必须同步从这里移除 */
  rigidBodies = [];
  /** 由本实例创建、登记在生命周期的软绳集合；destroyPhysics 时先于刚体销毁 */
  softRopes = /* @__PURE__ */ new Set();
  /** 已登记的软绳端点动态刚体：步后做落地扫掠稳定化并配置内置 CCD，销毁/注销时移除 */
  softRopeEndpoints = /* @__PURE__ */ new Set();
  /** 上一物理帧仍处于接触的碰撞对（combinedName 由排序后的两个 uuid 组成），用于判定 collision 与 end */
  earlierDetectedCollisions = [];
  /** 调试绘制器；无头模式或创建失败时为 null */
  debugDrawer = null;
  /** 销毁标记，保证 destroyPhysics 幂等并阻止销毁后的步进操作 */
  _destroyed = false;
  /** 复用的原生向量临时对象，步进时写入后交给原生调用，避免每帧重新分配 WASM 对象 */
  tmpBtVector3;
  /** 复用的原生四元数临时对象，用于运动学刚体位姿写回 */
  tmpBtQuaternion;
  /** Three.js 侧复用的临时向量：合成变换所用的位置 */
  tmpVector3 = new Vector33();
  /** Three.js 侧复用的临时向量：合成变换所用的缩放 */
  tmpVector3a = new Vector33();
  /** Three.js 侧复用的临时四元数：合成变换所用的旋转 */
  tmpQuaternion = new Quaternion2();
  /** Three.js 侧复用的临时矩阵：由位置/旋转/缩放的局部变换矩阵 */
  tmpMatrix4 = new Matrix42();
  /** Three.js 侧复用的临时矩阵：父节点世界矩阵的逆，或作为乘法中间结果 */
  tmpMatrix4a = new Matrix42();
  /** 自定义 CCD 每帧起始位姿缓存：键为启用 CCD 的动态刚体包装，值为步进前的世界位置/旋转 */
  ccdStartStates = /* @__PURE__ */ new Map();
  /**
   * 步前速度白名单：只登记需要读取“撞击前速度/初始速度”的刚体（飞机、吊物等），键为刚体包装，
   * 值为登记时一次性预分配的 THREE.Vector3 槽位，之后每帧复用、零分配。
   * 与对 rigidBodies 全量新建速度对象的做法不同，超大地图的静态刚体不会进入这条循环。
   * 登记/注销必须在两次 physics.update 之间同步完成，物理步进期间不得增删白名单。
   */
  preStepSlots = /* @__PURE__ */ new Map();
  /** 已执行的物理采样帧序号：每次 updatePhysics 的步前采样自增一次 */
  physicsFrame = 0;
  /** 各白名单刚体最近一次被采样的物理帧序号；getPreStepVelocity 用它拒绝跨帧的过期快照 */
  preStepSampledFrame = /* @__PURE__ */ new Map();
  /**
   * 物理步进完成后的同步回调集合（例如软绳运行时节点线的每帧刷新）。
   * 回调在 updatePhysics 末尾、全部软体长度投影/CCD 夹紧/刚体→Three 同步结束后调用，
   * 回调内部只应读取物理结果并刷新派生显示，不能再次调用 updatePhysics。
   * 使用 Set 便于按引用注销；遍历时对集合做浅拷贝，允许回调内部安全注销自身或其它回调。
   */
  afterPhysicsStepCallbacks = /* @__PURE__ */ new Set();
  /**
   * 私有构造函数：只允许通过 {@link PhantasyPhysics.create} 在后端加载完成后调用。
   * 负责保存配置、取用后端原生 API 初始化 Bullet 世界，并搭建各个门面对象。
   */
  constructor(scene, options, backend) {
    this.scene = scene;
    this.config = { ...options };
    const gravity = options.gravity ?? { x: 0, y: -9.81, z: 0 };
    this.gravity = { x: gravity.x ?? 0, y: gravity.y ?? -9.81, z: gravity.z ?? 0 };
    this.isHeadless = scene === "headless";
    this.backend = backend;
    const api = this.api;
    backend.init({ gravity: this.gravity, softBodies: options.softBodies });
    this.physicsWorld = backend.nativeWorld;
    this.worldTransform = new api.btTransform();
    this.tmpBtVector3 = new api.btVector3(0, 0, 0);
    this.tmpBtQuaternion = new api.btQuaternion(0, 0, 0, 1);
    this.factory = new Factories(scene);
    this.shapes = new Shapes(this);
    this.constraints = new Constraints(this);
    this.collisionEvents = new CollisionEvents();
    if (scene !== "headless") {
      this.debugDrawer = backend.createDebugDrawer(scene);
    }
  }
  /**
   * 异步创建物理世界：先通过 loader 完成依赖加载/后端准备，再初始化世界。
   * loader 必须由调用方创建并传入（例如 AmmoLoader），本类不接触全局脚本或资源路径。
   * 加载失败会原样抛出；若后端加载成功但世界初始化失败，会先释放后端再抛出原始错误。
   */
  static async create(scene, options) {
    if (!options || !options.loader || typeof options.loader.load !== "function") {
      throw new Error("PhantasyPhysics.create requires options.loader with a load() method");
    }
    const backend = await options.loader.load();
    try {
      return new _PhantasyPhysics(scene, options, backend);
    } catch (e) {
      try {
        backend.dispose();
      } catch {
      }
      throw e;
    }
  }
  // ===================== 软体（软绳）公开接口 =====================
  /**
   * 在当前物理世界创建一根 Bullet SoftBody 软绳并登记到生命周期集合。
   * 要求创建 PhantasyPhysics 时传 softBodies:true；否则后端抛错。
   * 参数由后端校验（节点数≥2、长度/质量有限正数等）。
   */
  createSoftRope(options) {
    if (this._destroyed) {
      throw new Error("[PhantasyPhysics] createSoftRope: physics is destroyed");
    }
    const rope = this.backend.createSoftRope(options);
    this.softRopes.add(rope);
    return rope;
  }
  /**
   * 注册一个物理步进完成后的回调，并返回幂等的注销函数。
   *
   * 调用时机：每次 updatePhysics 在软体长度层、自定义 CCD 与刚体→Three.js 位姿同步都完成后同步调用一次。
   * 典型用途：SoftRopeObject 每个物理帧从 Bullet 软体节点读取最新位置刷新运行时 LineSegments，
   * 避免外部只在传送/加载时手动刷新导致绳体显示停在初始位置。
   * 注意：回调内不得再次调用 updatePhysics；单个回调抛异常会被捕获并输出 console.error，不影响其它回调与物理步进。
   *
   * @param callback 无参同步回调
   * @returns 注销函数（重复调用无副作用）；物理实例销毁时会清空全部回调
   */
  addAfterPhysicsStepCallback(callback) {
    this.afterPhysicsStepCallbacks.add(callback);
    return () => {
      this.afterPhysicsStepCallbacks.delete(callback);
    };
  }
  /**
   * 登记软绳端点的动态刚体，启用落地防穿透稳定化并为端点配置 Bullet 内置 CCD（连续碰撞检测）。
   * 端点质量很小且受软体锚点冲量作用：接触求解与积分先于软体求解执行，软体锚点会对端点注入额外速度，
   * 若不做步后稳定化，端点会在落地时反复穿透地面并在高刷新率下因 motionState 外推出现视觉下陷。
   * 这里只处理接近竖直地面（命中法线 y > 0.5）的静态世界碰撞，不改变空中/悬挂/传送行为。
   * 注意：本方法会覆盖该刚体原有的内置 CCD 阈值/扫掠半径，且与自定义 CCD（enableCustomCcd）不混用；
   * 代理球半径取登记时端点世界 AABB 竖直高度的一半（半高），阈值按半径比例估算并夹紧到最小值。
   * @param body 同一物理实例中的动态软绳端点刚体包装
   * @throws Error 物理实例已销毁，或 body 不属于本实例/已销毁
   */
  registerSoftRopeEndpoint(body) {
    if (this._destroyed) {
      throw new Error("[PhantasyPhysics] registerSoftRopeEndpoint: physics is destroyed");
    }
    if (body.physics !== this || body.destroyed) {
      throw new Error("[PhantasyPhysics] registerSoftRopeEndpoint: body does not belong to this physics instance or is destroyed");
    }
    if (this.softRopeEndpoints.has(body)) {
      return;
    }
    const api = this.api;
    const minV = new api.btVector3(0, 0, 0);
    const maxV = new api.btVector3(0, 0, 0);
    try {
      body.ammo.getCollisionShape().getAabb(body.ammo.getCenterOfMassTransform(), minV, maxV);
      const halfHeight = Math.max((maxV.y() - minV.y()) * 0.5, SOFT_ROPE_ENDPOINT_CCD_MIN_RADIUS);
      body.setCcdSweptSphereRadius(halfHeight);
      body.setCcdMotionThreshold(Math.max(SOFT_ROPE_ENDPOINT_CCD_MIN_THRESHOLD, halfHeight * SOFT_ROPE_ENDPOINT_CCD_THRESHOLD_RATIO));
    } finally {
      api.destroy(minV);
      api.destroy(maxV);
    }
    this.softRopeEndpoints.add(body);
  }
  /**
   * 注销软绳端点刚体的落地稳定化登记（幂等），并关闭登记时配置的内置 CCD 阈值。
   * 应在端点刚体销毁前调用；销毁物理世界时本方法不再是必须步骤（destroyPhysics 会统一清理）。
   * @param body 之前登记过的端点刚体包装
   */
  unregisterSoftRopeEndpoint(body) {
    if (!this.softRopeEndpoints.delete(body)) {
      return;
    }
    if (!body.destroyed && body.physics === this) {
      try {
        body.setCcdMotionThreshold(0);
      } catch (e) {
        console.warn("[PhantasyPhysics] unregisterSoftRopeEndpoint: reset built-in ccd failed", e);
      }
    }
  }
  /**
   * 查询软绳端点初始陷入可站立地面时需要整体抬升的高度（米），只查询不修改刚体。
   * 用于软绳解码阶段、建立软体与锚点之前校正初始摆放：从端点正上方固定高度竖直向下扫掠（group8/mask3，
   * 只检测地面/障碍），命中向上表面且端点 AABB 底面低于命中表面时返回差值；否则返回 0。
   * 注意：仅用于初始摆放校正（不是逐帧稳定化）；在低矮屋顶/桥面下方且端点位于其下方时可能把该表面当作地面，
   * 因此搜索高度限制为 8m；动态刚体以外的静态/运动学端点返回 0。
   * @param body 同一物理实例中的端点刚体包装
   * @returns 需要抬升的高度（米，0 表示无需校正或非动态）
   * @throws Error 物理实例已销毁，或 body 不属于本实例/已销毁
   */
  queryBuriedSoftRopeEndpointLift(body) {
    if (this._destroyed) {
      throw new Error("[PhantasyPhysics] queryBuriedSoftRopeEndpointLift: physics is destroyed");
    }
    if (body.physics !== this || body.destroyed) {
      throw new Error("[PhantasyPhysics] queryBuriedSoftRopeEndpointLift: body does not belong to this physics instance or is destroyed");
    }
    const rb = body.ammo;
    if ((rb.getCollisionFlags() & 3) !== 0) {
      return 0;
    }
    const api = this.api;
    const minV = new api.btVector3(0, 0, 0);
    const maxV = new api.btVector3(0, 0, 0);
    try {
      rb.getCollisionShape().getAabb(rb.getCenterOfMassTransform(), minV, maxV);
      const origin = rb.getCenterOfMassTransform().getOrigin();
      const hit = this.backend.sweepConvexSphere(
        rb,
        SOFT_ROPE_ENDPOINT_GROUND_SWEEP_RADIUS,
        { x: origin.x(), y: maxV.y() + SOFT_ROPE_ENDPOINT_BURIAL_SEARCH_HEIGHT, z: origin.z() },
        { x: origin.x(), y: minV.y() - SOFT_ROPE_ENDPOINT_GROUND_SWEEP_MARGIN, z: origin.z() },
        DEFAULT_CUSTOM_CCD_COLLISION_GROUP,
        DEFAULT_CUSTOM_CCD_COLLISION_MASK,
        0
      );
      if (!hit.hit || hit.hitNormalWorld.y <= SOFT_ROPE_ENDPOINT_GROUND_MIN_NORMAL_Y) {
        return 0;
      }
      const lift = hit.hitPointWorld.y - minV.y();
      return lift > 1e-4 ? lift : 0;
    } catch (e) {
      console.warn("[PhantasyPhysics] queryBuriedSoftRopeEndpointLift failed", e);
      return 0;
    } finally {
      api.destroy(minV);
      api.destroy(maxV);
    }
  }
  /**
   * 沿 +Y 平移软绳端点动态刚体（含 interpolation 变换与 motionState），用于解码阶段整体抬升初始埋地的端点。
   * 同时写中心质心/插值/渲染运动状态并唤醒刚体，保证 Three wrapper 与刚体的世界位姿一致。
   * 必须在建立软体锚点/采样绳节点之前调用；若传入非正/非有限值将直接忽略。
   * @param body 同一物理实例中的动态端点刚体包装
   * @param lift 抬升距离（米，必须有限；<=0 忽略）
   * @throws Error 物理实例已销毁，或 body 不属于本实例/已销毁
   * @throws RangeError lift 非有限值
   */
  shiftSoftRopeEndpointY(body, lift) {
    if (this._destroyed) {
      throw new Error("[PhantasyPhysics] shiftSoftRopeEndpointY: physics is destroyed");
    }
    if (body.physics !== this || body.destroyed) {
      throw new Error("[PhantasyPhysics] shiftSoftRopeEndpointY: body does not belong to this physics instance or is destroyed");
    }
    if (!Number.isFinite(lift)) {
      throw new RangeError("[PhantasyPhysics] shiftSoftRopeEndpointY: lift must be finite");
    }
    if (lift <= 0) {
      return;
    }
    const api = this.api;
    const rb = body.ammo;
    const transform = rb.getCenterOfMassTransform();
    const origin = transform.getOrigin();
    const shifted = new api.btTransform();
    try {
      shifted.setIdentity();
      shifted.setRotation(transform.getRotation());
      const shiftedOrigin = new api.btVector3(origin.x(), origin.y() + lift, origin.z());
      try {
        shifted.setOrigin(shiftedOrigin);
      } finally {
        api.destroy(shiftedOrigin);
      }
      rb.setCenterOfMassTransform(shifted);
      rb.setInterpolationWorldTransform(shifted);
      const motionState = rb.getMotionState();
      if (motionState) {
        motionState.setWorldTransform(shifted);
      }
      rb.activate(true);
    } finally {
      api.destroy(shifted);
    }
  }
  /**
   * 软绳端点落地稳定化：在 Bullet 单步完成、同步 Three.js 之前，对已登记的软绳端点动态刚体做竖直地面扫掠。
   * 仅当命中法线朝上（y > 0.5，可站立地面/缓坡）时处理：
   * 1) 穿透超过阈值（默认 1cm）时沿法线 y 把质心抬升到地面之上，并同步 interpolation 变换与 motionState，
   *    同时对角速度施加阻尼（乘以 0.5），避免软体锚点持续向下推刚体造成数厘米埋入与持续弹跳；
   * 2) 端点底面距地面不超过容差（3mm）时，消去线速度沿地面法线向内的分量，并同步写入 interpolation 线性速度，
   *    防止 Bullet 在固定步长残差内按 m_localTime 外推 motionState 导致高刷新率下视觉下陷。
   * 静态/运动学/冻结刚体不处理；非竖直面（侧墙、斜面超过约60°）不在此处理范围。
   */
  stabilizeSoftRopeEndpoints() {
    if (this.softRopeEndpoints.size === 0) {
      return;
    }
    const api = this.api;
    for (const body of [...this.softRopeEndpoints]) {
      if (body.destroyed || body.physics !== this) {
        this.softRopeEndpoints.delete(body);
        continue;
      }
      const rb = body.ammo;
      if ((rb.getCollisionFlags() & 3) !== 0) {
        continue;
      }
      const minV = new api.btVector3(0, 0, 0);
      const maxV = new api.btVector3(0, 0, 0);
      try {
        rb.getCollisionShape().getAabb(rb.getCenterOfMassTransform(), minV, maxV);
        const transform = rb.getCenterOfMassTransform();
        const origin = transform.getOrigin();
        const fromY = maxV.y() + SOFT_ROPE_ENDPOINT_GROUND_SWEEP_RADIUS + SOFT_ROPE_ENDPOINT_GROUND_SWEEP_MARGIN;
        const toY = minV.y() - SOFT_ROPE_ENDPOINT_GROUND_SWEEP_RADIUS - SOFT_ROPE_ENDPOINT_GROUND_SWEEP_MARGIN;
        const hit = this.backend.sweepConvexSphere(
          rb,
          SOFT_ROPE_ENDPOINT_GROUND_SWEEP_RADIUS,
          { x: origin.x(), y: fromY, z: origin.z() },
          { x: origin.x(), y: toY, z: origin.z() },
          DEFAULT_CUSTOM_CCD_COLLISION_GROUP,
          DEFAULT_CUSTOM_CCD_COLLISION_MASK,
          0
        );
        if (!hit.hit || hit.hitNormalWorld.y <= SOFT_ROPE_ENDPOINT_GROUND_MIN_NORMAL_Y) {
          continue;
        }
        const penetration = hit.hitPointWorld.y - minV.y();
        if (penetration > SOFT_ROPE_ENDPOINT_GROUND_PENETRATION_THRESHOLD) {
          const shifted = new api.btTransform();
          try {
            shifted.setIdentity();
            shifted.setRotation(transform.getRotation());
            const shiftedOrigin = new api.btVector3(origin.x(), origin.y() + penetration, origin.z());
            try {
              shifted.setOrigin(shiftedOrigin);
            } finally {
              api.destroy(shiftedOrigin);
            }
            rb.setCenterOfMassTransform(shifted);
            rb.setInterpolationWorldTransform(shifted);
            const motionState = rb.getMotionState();
            if (motionState) {
              motionState.setWorldTransform(shifted);
            }
            const angular = rb.getAngularVelocity();
            const dampedAngular = new api.btVector3(
              angular.x() * SOFT_ROPE_ENDPOINT_GROUND_ANGULAR_DAMPING,
              angular.y() * SOFT_ROPE_ENDPOINT_GROUND_ANGULAR_DAMPING,
              angular.z() * SOFT_ROPE_ENDPOINT_GROUND_ANGULAR_DAMPING
            );
            try {
              rb.setAngularVelocity(dampedAngular);
            } finally {
              api.destroy(dampedAngular);
            }
            rb.activate(true);
          } finally {
            api.destroy(shifted);
          }
        }
        if (penetration > -SOFT_ROPE_ENDPOINT_GROUND_CONTACT_TOLERANCE) {
          const n = hit.hitNormalWorld;
          const lv = rb.getLinearVelocity();
          const vn = lv.x() * n.x + lv.y() * n.y + lv.z() * n.z;
          if (vn < 0) {
            const nv = new api.btVector3(lv.x() - n.x * vn, lv.y() - n.y * vn, lv.z() - n.z * vn);
            try {
              rb.setLinearVelocity(nv);
              rb.setInterpolationLinearVelocity(nv);
            } finally {
              api.destroy(nv);
            }
          }
        }
      } catch (e) {
        console.warn("[PhantasyPhysics] stabilizeSoftRopeEndpoint failed", e);
      } finally {
        api.destroy(minV);
        api.destroy(maxV);
      }
    }
  }
  /**
   * 把软绳指定节点锚定到刚体（appendAnchor 使用刚体当前世界变换计算局部锚点，因此调用前须先确定刚体位姿）。
   * @param rope 本实例创建的软绳
   * @param nodeIndex 节点索引（0..nodeCount-1）
   * @param body 同一物理实例中的刚体包装
   * @param disableCollisions 是否禁用锚点刚体与软绳之间的碰撞
   * @param influence 锚点影响因子（0–1，1 为完全跟随）
   */
  addSoftRopeAnchor(rope, nodeIndex, body, disableCollisions, influence) {
    if (this._destroyed) {
      throw new Error("[PhantasyPhysics] addSoftRopeAnchor: physics is destroyed");
    }
    if (!this.softRopes.has(rope)) {
      throw new Error("[PhantasyPhysics] addSoftRopeAnchor: rope does not belong to this physics instance");
    }
    if (!Number.isInteger(nodeIndex) || nodeIndex < 0 || nodeIndex >= rope.nodeCount) {
      throw new RangeError("[PhantasyPhysics] addSoftRopeAnchor: nodeIndex out of range");
    }
    if (body.physics !== this || body.destroyed) {
      throw new Error("[PhantasyPhysics] addSoftRopeAnchor: body does not belong to this physics instance or is destroyed");
    }
    if (!Number.isFinite(influence) || influence < 0 || influence > 1) {
      throw new RangeError("[PhantasyPhysics] addSoftRopeAnchor: influence must be within [0, 1]");
    }
    rope.native.appendAnchor(nodeIndex, body.ammo, !!disableCollisions, influence);
    rope.anchoredNodes.add(nodeIndex);
  }
  /** 移除并销毁一根软绳（幂等）；调用方需先处理引用该软绳的约束/业务对象 */
  removeSoftRope(rope) {
    if (!this.softRopes.has(rope)) {
      return;
    }
    this.softRopes.delete(rope);
    this.backend.removeSoftRope(rope);
  }
  /**
   * 读取软绳全部节点世界坐标，按 xyz 连续写入并返回 Float32Array（长度 nodeCount*3）。
   * @param rope 软绳
   * @param out 可选输出数组（长度必须足够）；未传时新分配
   */
  getSoftRopeNodePositions(rope, out) {
    const result = out && out.length >= rope.nodeCount * 3 ? out : new Float32Array(rope.nodeCount * 3);
    const nodes = rope.native.get_m_nodes();
    for (let i = 0; i < rope.nodeCount; i++) {
      const p = nodes.at(i).m_x;
      result[i * 3] = p.x();
      result[i * 3 + 1] = p.y();
      result[i * 3 + 2] = p.z();
    }
    return result;
  }
  /**
   * 直接覆盖软绳全部节点世界坐标（整串传送/初始化用）；clearVelocity 默认 true，同步清零节点速度与外力。
   * @param rope 软绳
   * @param positions xyz 连续数组，长度至少 nodeCount*3
   * @param clearVelocity 是否清除节点速度（默认 true）
   */
  setSoftRopeNodePositions(rope, positions, clearVelocity = true) {
    if (!this.softRopes.has(rope)) {
      throw new Error("[PhantasyPhysics] setSoftRopeNodePositions: rope does not belong to this physics instance");
    }
    if (positions.length < rope.nodeCount * 3) {
      throw new RangeError("[PhantasyPhysics] setSoftRopeNodePositions: positions length is too small");
    }
    const api = this.api;
    const temp = new api.btVector3(0, 0, 0);
    try {
      const nodes = rope.native.get_m_nodes();
      for (let i = 0; i < rope.nodeCount; i++) {
        const x = positions[i * 3];
        const y = positions[i * 3 + 1];
        const z = positions[i * 3 + 2];
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
          throw new RangeError("[PhantasyPhysics] setSoftRopeNodePositions: non-finite coordinate");
        }
        const node = nodes.at(i);
        temp.setValue(x, y, z);
        node.set_m_x(temp);
        node.set_m_q(temp);
        if (clearVelocity) {
          temp.setValue(0, 0, 0);
          node.set_m_v(temp);
          node.set_m_f(temp);
        }
      }
    } finally {
      api.destroy(temp);
    }
  }
  /** 设置软绳全部节点速度（xyz 连续数组，长度至少 nodeCount*3） */
  setSoftRopeNodeVelocities(rope, velocities) {
    if (!this.softRopes.has(rope)) {
      throw new Error("[PhantasyPhysics] setSoftRopeNodeVelocities: rope does not belong to this physics instance");
    }
    if (velocities.length < rope.nodeCount * 3) {
      throw new RangeError("[PhantasyPhysics] setSoftRopeNodeVelocities: velocities length is too small");
    }
    const api = this.api;
    const temp = new api.btVector3(0, 0, 0);
    try {
      const nodes = rope.native.get_m_nodes();
      for (let i = 0; i < rope.nodeCount; i++) {
        const x = velocities[i * 3];
        const y = velocities[i * 3 + 1];
        const z = velocities[i * 3 + 2];
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
          throw new RangeError("[PhantasyPhysics] setSoftRopeNodeVelocities: non-finite velocity");
        }
        temp.setValue(x, y, z);
        nodes.at(i).set_m_v(temp);
      }
    } finally {
      api.destroy(temp);
    }
  }
  /**
   * 登记一个需要在步进前采样速度的刚体（白名单式，只对真正需要的刚体登记）。
   * 可重复调用：已有槽位时直接复用；首次登记一次性分配两个 Vector3 槽位。
   */
  trackPreStepVelocity(body) {
    if (!body || this.preStepSlots.has(body)) {
      return;
    }
    this.preStepSlots.set(body, { linear: new Vector33(), angular: new Vector33() });
  }
  /** 注销刚体的步前速度快照登记（刚体销毁/吊物移除前必须调用） */
  untrackPreStepVelocity(body) {
    this.preStepSlots.delete(body);
    this.preStepSampledFrame.delete(body);
  }
  /**
   * 读取刚体在本物理帧步进前的线速度/角速度快照（副本）。
   * 碰撞事件在 backend.step 之后派发，此时真实刚体速度已经被接触求解器改写，
   * 需要“撞击前速度”的调用方（如坠毁自由落体）应使用本方法。
   * 未登记、当前帧尚未采样或物理世界已销毁时返回 undefined，由调用方决定回退策略。
   *
   * 生命周期约束：
   * - 快照只在 updatePhysics 的步前采样之后、同一物理帧的碰撞事件回调期间有效；
   * - 返回的是新对象，调用方可安全持有或修改，不会污染内部槽位。
   */
  getPreStepVelocity(body) {
    if (this._destroyed) {
      return void 0;
    }
    const slot = this.preStepSlots.get(body);
    if (!slot || this.preStepSampledFrame.get(body) !== this.physicsFrame) {
      return void 0;
    }
    return { linear: slot.linear.clone(), angular: slot.angular.clone() };
  }
  get api() {
    return this.backend.api;
  }
  /** 返回物理世界是否已销毁；销毁后的实例不可再执行步进或添加对象 */
  isDestroyed() {
    return this._destroyed;
  }
  // ===================== 主循环 =====================
  /**
   * 每帧主入口：推进一次物理模拟，然后基于新的接触状态派发碰撞事件。
   * 参数 delta 单位为毫秒；实例销毁后为空操作。
   */
  update(delta) {
    if (this._destroyed) {
      return;
    }
    this.updatePhysics(delta);
    this.detectCollisions();
  }
  /**
   * 推进物理世界并同步 Three.js 对象位姿。
   *
   * 同步方向：
   * - 运动学刚体：仅当 body.needUpdate 为 true 时，把 Three.js 对象的世界位姿写回 Bullet；
   * - 普通动态刚体：步进后把 Bullet 的世界变换换算回 Three.js（含 offset、缩放规则及父节点局部变换）；
   * - 静态刚体不做位姿回写；body.skipUpdate 为 true 的对象跳过回写。
   * 参数 delta 单位为毫秒，传给后端的步进时间会转换为秒。
   */
  updatePhysics(delta) {
    if (this._destroyed) {
      return;
    }
    const worldTransform = this.worldTransform;
    const tmpBtVector3 = this.tmpBtVector3;
    const tmpBtQuaternion = this.tmpBtQuaternion;
    if (!worldTransform || !tmpBtVector3 || !tmpBtQuaternion) {
      return;
    }
    const maxSubSteps = this.config.maxSubSteps ?? 4;
    const fixedTimeStep = this.config.fixedTimeStep ?? 1 / 60;
    this.captureCcdStartStates();
    this.samplePreStepVelocities();
    this.backend.step(delta / 1e3, maxSubSteps, fixedTimeStep);
    this.applyCustomCcd(worldTransform, tmpBtVector3, tmpBtQuaternion);
    this.stabilizeSoftRopeEndpoints();
    for (const objThree of [...this.rigidBodies]) {
      const body = objThree.body;
      if (!body || body.destroyed) {
        continue;
      }
      body.impact = [];
      const objPhys = body.ammo;
      const motionState = objPhys.getMotionState();
      if (!motionState) {
        continue;
      }
      motionState.getWorldTransform(worldTransform);
      if (body.didUpdate) {
        if (body._emitUpdateEvents) {
          body.eventEmitter.emit("update");
        }
        body.didUpdate = false;
      }
      if (objPhys.isKinematicObject() && body.needUpdate) {
        objThree.getWorldQuaternion(this.tmpQuaternion);
        objThree.getWorldPosition(this.tmpVector3);
        tmpBtVector3.setValue(this.tmpVector3.x, this.tmpVector3.y, this.tmpVector3.z);
        tmpBtQuaternion.setValue(this.tmpQuaternion.x, this.tmpQuaternion.y, this.tmpQuaternion.z, this.tmpQuaternion.w);
        worldTransform.setOrigin(tmpBtVector3);
        worldTransform.setRotation(tmpBtQuaternion);
        motionState.setWorldTransform(worldTransform);
        body.needUpdate = false;
      } else if (body.skipUpdate) {
        continue;
      } else if (!objPhys.isStaticObject()) {
        const origin = worldTransform.getOrigin();
        const rotation = worldTransform.getRotation();
        const offset = body.offset;
        const shape = objPhys.getCollisionShape();
        const scaling = shape.getLocalScaling();
        let sx;
        let sy;
        let sz;
        if (body.ignoreScale) {
          sx = objThree.scale.x;
          sy = objThree.scale.y;
          sz = objThree.scale.z;
        } else {
          sx = scaling.x();
          sy = scaling.y();
          sz = scaling.z();
        }
        this.tmpVector3.set(origin.x() + offset.x, origin.y() + offset.y, origin.z() + offset.z);
        this.tmpQuaternion.set(rotation.x(), rotation.y(), rotation.z(), rotation.w());
        this.tmpVector3a.set(sx, sy, sz);
        this.tmpMatrix4.compose(this.tmpVector3, this.tmpQuaternion, this.tmpVector3a);
        if (objThree.parent) {
          this.tmpMatrix4a.copy(objThree.parent.matrixWorld).invert();
        } else {
          this.tmpMatrix4a.identity();
        }
        this.tmpMatrix4a.multiply(this.tmpMatrix4);
        this.tmpMatrix4a.decompose(objThree.position, objThree.quaternion, objThree.scale);
      }
    }
    for (const callback of [...this.afterPhysicsStepCallbacks]) {
      try {
        callback();
      } catch (e) {
        console.error("[PhantasyPhysics] after-physics-step callback failed", e);
      }
    }
  }
  /**
   * 在物理步进前采样启用自定义 CCD 的动态刚体起始位姿。
   * 只缓存“启用 CCD、且非静态/运动学（flags & 3 === 0）”的刚体；冻结期 kinematic 刚体不参与缓存与扫掠。
   * 必须在 backend.step 之前调用：step 会积分真实刚体变换，步后再读只能拿到终点位姿。
   * 注意必须从真实刚体变换（getCenterOfMassTransform）读取，而不是 motionState：
   * Bullet 在步末会把 motionState 同步为带插值/外推的渲染位姿，它可能落后于真实物理位置，
   * 若用 motionState 采样，首帧的位移会被算得过小从而漏掉整步扫掠。
   */
  captureCcdStartStates() {
    for (const objThree of [...this.rigidBodies]) {
      const body = objThree.body;
      if (!body || body.destroyed) {
        continue;
      }
      if (!body.customCcd || (body.ammo.getCollisionFlags() & 3) !== 0) {
        this.ccdStartStates.delete(body);
        continue;
      }
      const physicalTransform = body.ammo.getCenterOfMassTransform();
      const origin = physicalTransform.getOrigin();
      const rotation = physicalTransform.getRotation();
      let state = this.ccdStartStates.get(body);
      if (!state) {
        state = { position: new Vector33(), quaternion: new Quaternion2() };
        this.ccdStartStates.set(body, state);
      }
      state.position.set(origin.x(), origin.y(), origin.z());
      state.quaternion.set(rotation.x(), rotation.y(), rotation.z(), rotation.w());
    }
  }
  /**
   * 步进前为白名单中的刚体采样线速度/角速度，写入登记时预分配的槽位。
   * 只做 2 次原生向量取值与 2 次 Vector3.set，不产生新的 JS/原生对象；
   * 每个刚体记录本次采样的帧号，供 getPreStepVelocity 判定快照是否属于当前物理帧。
   */
  samplePreStepVelocities() {
    this.physicsFrame++;
    for (const [body, slot] of this.preStepSlots) {
      if (!body || body.destroyed || !body.ammo) {
        continue;
      }
      const linear = body.ammo.getLinearVelocity();
      const angular = body.ammo.getAngularVelocity();
      slot.linear.set(linear.x(), linear.y(), linear.z());
      slot.angular.set(angular.x(), angular.y(), angular.z());
      this.preStepSampledFrame.set(body, this.physicsFrame);
    }
  }
  /**
   * 对启用自定义 CCD 的动态刚体执行步后凸球扫掠，并在命中 TOI（时间分数 < 1）时夹紧位姿。
   * 位移平方未超过阈值平方时跳过扫掠（与 Bullet 内置 CCD 阈值语义一致）。
   * 命中后只夹紧位姿与运动状态、不施加冲量也不修改速度：与 Bullet 内置 CCD 相同，
   * 后续接触由下一物理步的接触求解器处理。夹紧时旋转用四元数按 fraction 插值（slerp）。
   * 冻结期 kinematic 刚体不参与（步前已从缓存排除，此处再校验一次防止帧内状态变化）。
   * @param worldTransform 复用的原生变换对象
   * @param tmpBtVector3 复用的原生向量临时对象
   * @param tmpBtQuaternion 复用的原生四元数临时对象
   */
  applyCustomCcd(worldTransform, tmpBtVector3, tmpBtQuaternion) {
    for (const [body, startState] of [...this.ccdStartStates.entries()]) {
      this.ccdStartStates.delete(body);
      if (body.destroyed || !body.customCcd) {
        continue;
      }
      if ((body.ammo.getCollisionFlags() & 3) !== 0) {
        continue;
      }
      const motionState = body.ammo.getMotionState();
      if (!motionState) {
        continue;
      }
      const physicalTransform = body.ammo.getCenterOfMassTransform();
      const endOrigin = physicalTransform.getOrigin();
      const endRotation = physicalTransform.getRotation();
      const endX = endOrigin.x();
      const endY = endOrigin.y();
      const endZ = endOrigin.z();
      const config = body.customCcd;
      const threshold = config.motionThreshold ?? config.radius * DEFAULT_CUSTOM_CCD_MOTION_THRESHOLD_FACTOR;
      const dx = endX - startState.position.x;
      const dy = endY - startState.position.y;
      const dz = endZ - startState.position.z;
      if (dx * dx + dy * dy + dz * dz <= threshold * threshold) {
        continue;
      }
      const hit = this.backend.sweepConvexSphere(
        body.ammo,
        config.radius,
        { x: startState.position.x, y: startState.position.y, z: startState.position.z },
        { x: endX, y: endY, z: endZ },
        config.collisionGroup ?? DEFAULT_CUSTOM_CCD_COLLISION_GROUP,
        config.collisionMask ?? DEFAULT_CUSTOM_CCD_COLLISION_MASK,
        config.allowedPenetration
      );
      if (!hit.hit || !Number.isFinite(hit.fraction) || hit.fraction >= 1) {
        continue;
      }
      const fraction = Math.max(0, hit.fraction);
      const clampedX = startState.position.x + dx * fraction;
      const clampedY = startState.position.y + dy * fraction;
      const clampedZ = startState.position.z + dz * fraction;
      const endQuaternion = new Quaternion2(endRotation.x(), endRotation.y(), endRotation.z(), endRotation.w());
      this.tmpQuaternion.slerpQuaternions(startState.quaternion, endQuaternion, fraction);
      tmpBtVector3.setValue(clampedX, clampedY, clampedZ);
      tmpBtQuaternion.setValue(this.tmpQuaternion.x, this.tmpQuaternion.y, this.tmpQuaternion.z, this.tmpQuaternion.w);
      worldTransform.setOrigin(tmpBtVector3);
      worldTransform.setRotation(tmpBtQuaternion);
      motionState.setWorldTransform(worldTransform);
      body.ammo.setCenterOfMassTransform(worldTransform);
      body.ammo.setInterpolationWorldTransform(worldTransform);
      body.ammo.activate(true);
    }
  }
  /**
   * 凸球扫掠查询：用代理球沿 from→to 扫掠世界，返回过滤后的首个命中（TOI、命中点/法线、命中刚体标志）。
   * 回调采用 Ammo 自定义的 btLiftClosestNotMeConvexResultCallback：按 group/mask 过滤，
   * 排除发起体自身与无接触响应物体（如 sensor），并忽略沿接触法线背离运动的命中。
   * 不改变世界状态、不推进物理。
   * @param options 扫掠参数（发起物理体、半径、起终点、碰撞组/掩码、允许穿透量）
   * @returns 命中结果；hitBody 仅在命中刚体绑定 PhysicsBody 包装时提供
   * @throws Error 物理世界已销毁或 body 不属于本实例/已销毁时抛出
   * @throws RangeError 半径、起终点坐标或允许穿透量非法时抛出（由后端校验）
   */
  sweepConvexSphere(options) {
    if (this._destroyed) {
      throw new Error("[PhantasyPhysics] sweepConvexSphere: physics is destroyed");
    }
    const body = options.body;
    if (body.physics !== this || body.destroyed) {
      throw new Error("[PhantasyPhysics] sweepConvexSphere: body does not belong to this physics or has been destroyed");
    }
    const result = this.backend.sweepConvexSphere(
      body.ammo,
      options.radius,
      options.from,
      options.to,
      options.collisionGroup ?? DEFAULT_CUSTOM_CCD_COLLISION_GROUP,
      options.collisionMask ?? DEFAULT_CUSTOM_CCD_COLLISION_MASK,
      options.allowedPenetration
    );
    return {
      hit: result.hit,
      fraction: result.fraction,
      hitObject: result.hitObject,
      hitBody: result.hitObject?.body,
      hitCollisionFlags: result.hitCollisionFlags,
      hitPointWorld: result.hitPointWorld,
      hitNormalWorld: result.hitNormalWorld
    };
  }
  /**
       * 基于本帧的接触流形派发碰撞事件，并维护跨帧的“接触对”状态。
  
       *
       * 规则：
       * - 只处理双方都已绑定 Three.js 对象与 PhysicsBody、且至少一方开启 checkCollisions（或 breakable，首期未实现）的接触对；
       * - 每对物体每帧只取第一个距离 ≤ 0 的接触点，且同一对物体每帧最多派发一次事件、记录一次 impact；
       * - 上一帧已存在该对 → 'collision'；首次出现 → 'start'；上一帧存在而本帧消失 → 'end'；
       * - combinedName 用排序后的 uuid 组成，仅作为状态键；事件载荷 bodies 保持 Bullet 流形顺序 [obj0, obj1]，不排序。
       */
  detectCollisions() {
    const detectedCollisions = [];
    const pairs = this.backend.collectContacts();
    for (const pair of pairs) {
      const rb0 = pair.bodyA;
      const rb1 = pair.bodyB;
      const threeObject0 = rb0.threeObject;
      const threeObject1 = rb1.threeObject;
      if (!threeObject0 || !threeObject1) {
        continue;
      }
      if (rb0.name === "" && rb1.name === "") {
        continue;
      }
      const body0 = threeObject0.body;
      const body1 = threeObject1.body;
      if (!body0 || !body1) {
        continue;
      }
      const checkCollisions = !!body0.checkCollisions || !!body1.checkCollisions;
      const checkBreakable = !!body0.breakable || !!body1.breakable;
      if (typeof threeObject0.fragmentDepth === "undefined") {
        threeObject0.fragmentDepth = 0;
      }
      if (typeof threeObject1.fragmentDepth === "undefined") {
        threeObject1.fragmentDepth = 0;
      }
      if (!checkCollisions && !checkBreakable) {
        continue;
      }
      let event = "start";
      let contactFound = false;
      for (const contact of pair.contacts) {
        if (contact.distance > 0) {
          continue;
        }
        contactFound = true;
        if (checkCollisions) {
          const names = [threeObject0.uuid, threeObject1.uuid].sort();
          const combinedName = `${names[0]}__${names[1]}`;
          if (this.earlierDetectedCollisions.find((el) => el.combinedName === combinedName)) {
            event = "collision";
          }
          if (!detectedCollisions.find((el) => el.combinedName === combinedName)) {
            detectedCollisions.push({ combinedName, collision: true });
            const point = { x: contact.point.x, y: contact.point.y, z: contact.point.z };
            const normal = { x: contact.normal.x, y: contact.normal.y, z: contact.normal.z };
            body0.impact.push({ impulse: contact.impulse, point, normal, name: threeObject1.name });
            body1.impact.push({ impulse: contact.impulse, point, normal, name: threeObject0.name });
            this.collisionEvents.emit("collision", { bodies: [threeObject0, threeObject1], event });
          }
        }
        break;
      }
      if (!contactFound) {
        continue;
      }
    }
    for (const el of this.earlierDetectedCollisions) {
      const { combinedName } = el;
      if (!detectedCollisions.find((d) => d.combinedName === combinedName)) {
        const split = combinedName.split("__");
        const obj0 = this.rigidBodies.find((obj) => obj.uuid === split[0]);
        const obj1 = this.rigidBodies.find((obj) => obj.uuid === split[1]);
        if (obj0 && obj1) {
          this.collisionEvents.emit("collision", { bodies: [obj0, obj1], event: "end" });
        }
      }
    }
    this.earlierDetectedCollisions = [...detectedCollisions];
  }
  // ===================== 形状准备 =====================
  /**
   * 根据 Three.js 对象推断/归一化碰撞形状类型与参数，供后续 createCollisionShape 使用。
   * 优先级：显式 config.shape → object.shape → geometry.type 推断 → 兜底 box。
   * 若开启 autoCenter，会直接修改对象（或组内各 Mesh）的几何数据使其居中，调用方需知晓。
   */
  prepareThreeObjectForCollisionShape(object, config = {}) {
    const { autoCenter = false } = config;
    const defaultParams = {
      width: 1,
      height: 1,
      depth: 1,
      radius: 1,
      radiusTop: 1,
      radiusBottom: 1,
      tube: 0.4,
      tubularSegments: 6
    };
    let shape = "unknown";
    const geometry = object.geometry;
    const type = object.isMesh && geometry ? geometry.type : "unknown";
    if (typeof type === "string") {
      if (/box/i.test(type)) shape = "box";
      else if (/cone/i.test(type)) shape = "cone";
      else if (/cylinder/i.test(type)) shape = "cylinder";
      else if (/extrude/i.test(type)) shape = "extrude";
      else if (/plane/i.test(type)) shape = "plane";
      else if (/sphere/i.test(type)) shape = "sphere";
      else if (/torus/i.test(type)) shape = "torus";
    }
    let geometryParameters = {};
    if (geometry !== void 0 && "parameters" in geometry) {
      const rawParameters = geometry.parameters;
      if (rawParameters !== null && typeof rawParameters === "object") {
        for (const [key, value] of Object.entries(rawParameters)) {
          geometryParameters[key] = value;
        }
      }
    }
    let params = { ...defaultParams, ...geometryParameters };
    if (config.shape) {
      params = { ...defaultParams, ...config };
      shape = config.shape;
    } else if (object.shape) {
      shape = object.shape;
    }
    for (const key of Object.keys(params)) {
      if (typeof params[key] === "undefined" && defaultParams[key]) {
        params[key] = defaultParams[key];
      }
    }
    if (autoCenter) {
      if (object.isMesh && object.geometry) {
        object.geometry.center();
      } else if (object.isGroup) {
        const box = new Box32();
        const center = new Vector33();
        box.setFromObject(object).getCenter(center);
        object.traverse((child) => {
          const mesh = child;
          if (mesh.isMesh && mesh.geometry) {
            mesh.geometry.translate(-center.x, -center.y, -center.z);
          }
        });
      }
    }
    if (shape === "cylinder") {
      params.radius = config.radius || params.radiusTop;
    }
    if (shape === "extrude") shape = "hacd";
    if (shape === "mesh" || shape === "convex") shape = "convexMesh";
    if (shape === "concave") shape = "concaveMesh";
    if (shape === "GImpact" || shape === "gimpactMesh") shape = "gimpact";
    if (shape === "unknown") {
      console.warn(`[PhantasyPhysics] Shape for ${object.name} not recognized! Will fallback to box.`);
      shape = "box";
    }
    return { shape, params, object };
  }
  /**
   * 调用后端创建单个原生碰撞形状。
   * 参数会先与默认值合并；object 仅对凸包/三角网格/HACD 等需要读取几何数据的形状有意义。
   * 返回的是需要由本类/后端统一销毁的原生形状对象。
   */
  createCollisionShape(shape, params = {}, object) {
    const defaultParams = {
      width: 1,
      height: 1,
      depth: 1,
      radius: 1,
      radiusTop: 1,
      radiusBottom: 1,
      tube: 0.4,
      tubularSegments: 6
    };
    const merged = { ...defaultParams, ...params ?? {} };
    return this.backend.createShape(shape, merged, object);
  }
  /**
   * 将多个子形状合并为复合形状（btCompoundShape）。
   * 子形状的所有权转移给复合形状：销毁复合形状时后端会递归销毁其子形状与资源。
   */
  mergeCollisionShapesToCompoundShape(collisionShapes) {
    return this.backend.createCompoundShape(collisionShapes);
  }
  /**
   * 为碰撞形状设置 margin 与局部位置/旋转/缩放，并返回一个新建的 btTransform。
   * 后端会释放为设置旋转/缩放创建的临时原生对象，但返回的 btTransform 本身不会释放；
   * 调用方需持有它并交给 createRigidBody（其内部构造刚体后立即释放该局部变换）。
   */
  applyPosQuatScaleMargin(collisionShape, pos = new Vector33(), quat = new Quaternion2(), scale = new Vector33(1, 1, 1), margin = 0.01) {
    return this.backend.applyShapeTransform(collisionShape, pos, quat, scale, margin);
  }
  /**
   * 根据碰撞形状、局部变换、质量与是否禁用休眠创建原生刚体。
   * mass 为 0 表示静态/运动学刚体；disableDeactivation 为 true 时禁止进入休眠。
   * 返回刚体由后端登记，后续通过 addRigidBodyToWorld 加入世界并包装为 PhysicsBody。
   */
  collisionShapeToRigidBody(collisionShape, localTransform, mass, disableDeactivation) {
    return this.backend.createRigidBody(collisionShape, localTransform, mass, disableDeactivation).body;
  }
  /**
   * 把已创建的刚体加入 Bullet 世界，并与 Three.js 对象双向绑定。
   * 依次完成：登记到 rigidBodies、按 group/mask 加入世界、命名、创建 PhysicsBody 包装、
   * 绑定原生指针与反向引用、可选位置 offset、设置 collisionFlags。
   */
  addRigidBodyToWorld(object, rigidBody, collisionFlags = 0, collisionGroup = 1, collisionMask = -1, offset) {
    this.rigidBodies.push(object);
    this.backend.addRigidBody(rigidBody, collisionGroup, collisionMask);
    const ptrValue = Object.values(rigidBody)[0];
    if (!object.name) {
      object.name = `object-${object.id}`;
    }
    rigidBody.name = object.name;
    const body = new PhysicsBody(this, rigidBody);
    object.body = body;
    object.hasBody = true;
    if (typeof ptrValue === "number") {
      object.ptr = ptrValue;
    }
    rigidBody.threeObject = object;
    if (offset) {
      body.offset = { x: offset.x ?? 0, y: offset.y ?? 0, z: offset.z ?? 0 };
    }
    body.setCollisionFlags(collisionFlags);
    return body;
  }
  /**
   * 登记绕过 PhysicsBody 包装、直接创建的原始刚体（例如无限地面）。
   * 这类刚体不在 rigidBodies 中，后端单独持有，destroyPhysics 时同样会被统一释放。
   */
  registerRawRigidBody(record) {
    this.backend.registerRawRigidBody(record);
  }
  // ===================== 添加刚体 =====================
  /**
   * 为已存在的 Three.js 对象添加物理刚体（enable3d 风格的 add.existing 入口）。
   *
   * 两条路径：
   * 1. config.compound 非空：按每项配置创建子形状并合并为复合形状（忽略对象自身几何与子节点）；
   * 2. 否则自动推断：优先使用显式 shape / Mesh 自身几何；若仍未知则遍历直接子 Mesh（addChildren）生成
   *    带局部偏移的复合形状；最后兜底以对象自身几何生成形状。
   * 初始位姿取对象当前的世界位置/旋转/缩放；父节点存在时这些值已包含父级变换。
   */
  addExisting(object, config = {}) {
    const { hasBody } = object;
    if (hasBody) {
      console.warn(`[PhantasyPhysics] Object "${object.name}" already has a physical body!`);
      return;
    }
    const pos = new Vector33();
    const quat = new Quaternion2();
    const scale = new Vector33();
    object.getWorldPosition(pos);
    object.getWorldQuaternion(quat);
    object.getWorldScale(scale);
    const isStaticObject = ((config.collisionFlags || 0) & 1) !== 0;
    const isKinematicObject = ((config.collisionFlags || 0) & 2) !== 0;
    const {
      shape = "unknown",
      compound = [],
      mass = isStaticObject || isKinematicObject ? 0 : 1,
      collisionFlags = 0,
      collisionGroup = 1,
      collisionMask = -1,
      offset = void 0,
      breakable = false,
      addChildren = true,
      margin = 0.01,
      ignoreScale = false,
      fractureImpulse = 1
    } = config;
    if (ignoreScale) {
      scale.set(1, 1, 1);
    }
    if (compound.length >= 1) {
      const collisionShapes2 = compound.map((s) => this.createCollisionShape(s.shape, s));
      const compoundShape = this.mergeCollisionShapesToCompoundShape(collisionShapes2);
      const localTransform2 = this.applyPosQuatScaleMargin(compoundShape, pos, quat, scale, margin);
      const rigidBody2 = this.collisionShapeToRigidBody(compoundShape, localTransform2, mass, isKinematicObject);
      const body2 = this.addRigidBodyToWorld(object, rigidBody2, collisionFlags, collisionGroup, collisionMask, offset);
      body2.breakable = breakable;
      body2.fractureImpulse = fractureImpulse;
      body2.ignoreScale = ignoreScale;
      return;
    }
    const collisionShapes = [];
    if (shape !== "unknown" || object.isMesh) {
      const p = this.prepareThreeObjectForCollisionShape(object, config);
      const cs = this.createCollisionShape(p.shape, p.params, p.object);
      collisionShapes.push(cs);
    }
    if (shape === "unknown" && addChildren && object.children.length >= 1) {
      object.children.forEach((childObject) => {
        const child = childObject;
        if (child.isMesh) {
          const p = this.prepareThreeObjectForCollisionShape(child);
          const cs = this.createCollisionShape(p.shape, p.params, p.object);
          cs._childOffset = {
            pos: child.position.clone(),
            quat: child.quaternion.clone(),
            scale: child.scale.clone(),
            margin
          };
          collisionShapes.push(cs);
        }
      });
    }
    if (collisionShapes.length === 0) {
      const p = this.prepareThreeObjectForCollisionShape(object, config);
      const cs = this.createCollisionShape(p.shape, p.params, p.object);
      collisionShapes.push(cs);
    }
    const collisionShape = collisionShapes.length === 1 ? collisionShapes[0] : this.mergeCollisionShapesToCompoundShape(collisionShapes);
    const localTransform = this.applyPosQuatScaleMargin(collisionShape, pos, quat, scale, margin);
    const rigidBody = this.collisionShapeToRigidBody(collisionShape, localTransform, mass, isKinematicObject);
    const body = this.addRigidBodyToWorld(object, rigidBody, collisionFlags, collisionGroup, collisionMask, offset);
    body.breakable = breakable;
    body.fractureImpulse = fractureImpulse;
    body.ignoreScale = ignoreScale;
  }
  // ===================== 门面 getter =====================
  /**
   * enable3d 兼容的添加门面。每次访问都会返回一组绑定当前实例的新方法对象，不建议长期缓存。
   * - collider：为两个已绑定物理体的对象注册专用碰撞回调；
   * - constraints：约束添加器（当前支持 pointToPoint）；
   * - existing：为已有 Three.js 对象添加刚体；
   * - plane / box / ground 等：创建 Three.js 网格与物理体并加入场景。
   */
  get add() {
    return {
      // 注册两个对象之间的专用碰撞监听；内部会把双方 checkCollisions 置为 true 并按对象对过滤回调
      collider: (object1, object2, eventCallback) => this.collisionEvents.addCollider(object1, object2, eventCallback),
      // 约束添加入口：当前仅实现 pointToPoint，返回原生约束对象以兼容 oneWay 等 Ammo 扩展
      constraints: this.constraints.addConstraints,
      // 为已存在的 Three.js 对象创建并绑定物理刚体
      existing: (object, config = {}) => this.addExisting(object, config),
      // 以下为内置几何体便捷入口：委托 Shapes 创建网格、材质并调用 addExisting，返回创建的网格对象
      plane: (planeConfig = {}, materialConfig = {}) => this.shapes.addPlane(planeConfig, materialConfig),
      sphere: (sphereConfig = {}, materialConfig = {}) => this.shapes.addSphere(sphereConfig, materialConfig),
      ground: (groundConfig = {}, materialConfig = {}) => this.shapes.addGround(groundConfig, materialConfig),
      box: (boxConfig = {}, materialConfig = {}) => this.shapes.addBox(boxConfig, materialConfig),
      capsule: (capsuleConfig = {}, materialConfig = {}) => this.shapes.addCapsule(capsuleConfig, materialConfig),
      cylinder: (cylinderConfig = {}, materialConfig = {}) => this.shapes.addCylinder(cylinderConfig, materialConfig),
      cone: (coneConfig = {}, materialConfig = {}) => this.shapes.addCone(coneConfig, materialConfig),
      torus: (torusConfig = {}, materialConfig = {}) => this.shapes.addTorus(torusConfig, materialConfig),
      extrude: (extrudeConfig, materialConfig = {}) => this.shapes.addExtrude(extrudeConfig, materialConfig)
    };
  }
  /**
   * enable3d 兼容的调试门面：无头模式或调试绘制器创建失败时返回 null。
   * enable/disable 控制调试线显隐；mode 设置绘制掩码（默认 1，即线框模式）。
   */
  get debug() {
    const debugDrawer = this.debugDrawer;
    if (this.isHeadless || !debugDrawer) {
      return null;
    }
    return {
      enable: () => debugDrawer.enable(),
      mode: (debugMode = 1) => debugDrawer.setDebugMode(debugMode),
      disable: () => debugDrawer.disable()
    };
  }
  /** 重绘调试线；仅在非无头模式且调试绘制已启用时执行，建议每帧在 update 之后调用。 */
  updateDebugger() {
    if (!this.isHeadless && this.debugDrawer?.enabled) {
      this.debugDrawer.update();
    }
  }
  // ===================== 销毁 =====================
  /**
   * 销毁单个物理体（可传入 Three.js 物理对象或其 PhysicsBody 包装）。
   * 若对象没有绑定有效刚体则静默忽略；可重复调用。
   */
  destroy(body) {
    this.destroyBodyInternal(body, true);
  }
  /**
   * 销毁单个刚体的内部实现。
   * @param body Three.js 物理对象或 PhysicsBody 包装
   * @param removeFromWorld 是否先从原生世界移除（销毁整个物理世界时也逐个移除，保证顺序一致）
   * @returns 是否确实销毁了一个带原生刚体的包装对象
   *
   * 释放顺序：从原生世界移除刚体 → 解绑碰撞事件 → 取回碰撞形状 → 释放刚体（含 motionState 与该体的临时缓存）
   * → 释放形状（复合形状递归子形状与三角网格资源由后端处理）→ 清理包装/对象上的双向引用与列表登记。
   * 形状必须在释放刚体之前取出，且之后才释放，避免刚体仍指向已销毁的形状或丢失形状引用。
   */
  destroyBodyInternal(body, removeFromWorld) {
    if (!body) {
      return false;
    }
    let pb;
    if (isPhysicsBody(body)) {
      pb = body;
    } else {
      pb = body.body;
    }
    if (!pb || pb.destroyed) {
      return false;
    }
    const rb = pb.ammo;
    const obj = rb.threeObject;
    if (removeFromWorld) {
      this.backend.removeRigidBody(rb);
    }
    pb._detach();
    let shape;
    try {
      shape = rb.getCollisionShape();
    } catch {
      shape = void 0;
    }
    this.backend.destroyRigidBody(rb);
    try {
      if (shape) {
        this.backend.destroyShape(shape);
      }
    } catch (e) {
      console.warn("[PhantasyPhysics] destroy collision shape failed", e);
    }
    this.ccdStartStates.delete(pb);
    this.softRopeEndpoints.delete(pb);
    this.preStepSlots.delete(pb);
    this.preStepSampledFrame.delete(pb);
    pb.destroyed = true;
    if (obj) {
      if (obj.body === pb) {
        obj.body = void 0;
      }
      obj.hasBody = false;
      try {
        delete rb.threeObject;
      } catch {
      }
      this.removeRigidBodyRef(obj);
    } else if (!isPhysicsBody(body) && body.body === pb) {
      this.removeRigidBodyRef(body);
    }
    return true;
  }
  /** 从 rigidBodies 中移除指定对象的全部登记项（倒序遍历以便安全 splice，并兼容重复登记）。 */
  removeRigidBodyRef(obj) {
    for (let i = this.rigidBodies.length - 1; i >= 0; i--) {
      if (this.rigidBodies[i] === obj) {
        this.rigidBodies.splice(i, 1);
      }
    }
  }
  /**
   * 幂等销毁整个物理世界及其拥有的全部资源；典型调用时机为场景销毁/重建、引擎 disposePhysics。
   * 销毁后实例被标记为已销毁，所有步进入口空转，scene、后端世界与原生临时句柄均失效。
   *
   * 顺序说明：先解除业务对象包装的刚体（避免后续清理期间事件回调再访问对象）→ 约束 → 未包装的原生刚体
   * → 调试绘制器 → 事件监听 → 后端世界及内核对象 → 本类自有的原生临时句柄 → 清空引用。
   * 每个阶段都单独捕获异常并继续，确保单个资源异常不会阻断其余资源的回收。
   */
  destroyPhysics() {
    if (this._destroyed) {
      return;
    }
    this._destroyed = true;
    for (const rope of [...this.softRopes]) {
      try {
        this.removeSoftRope(rope);
      } catch (e) {
        console.warn("[PhantasyPhysics] destroy soft rope failed", e);
      }
    }
    for (const obj of [...this.rigidBodies]) {
      try {
        this.destroyBodyInternal(obj, true);
      } catch (e) {
        console.warn("[PhantasyPhysics] destroy rigid body object failed", e);
      }
    }
    this.rigidBodies.length = 0;
    try {
      if (this.scene && this.scene !== "headless") {
        this.scene.traverse((child) => {
          const obj = child;
          const body = obj.body;
          if (obj.hasBody && body && !body.destroyed) {
            try {
              this.destroyBodyInternal(obj, true);
            } catch {
            }
          }
        });
      }
    } catch {
    }
    try {
      this.backend.disposeAllConstraints();
    } catch (e) {
      console.warn("[PhantasyPhysics] dispose constraints failed", e);
    }
    try {
      this.backend.disposeAllNativeBodies();
    } catch (e) {
      console.warn("[PhantasyPhysics] dispose native bodies failed", e);
    }
    if (this.debugDrawer) {
      try {
        this.debugDrawer.disable();
        if (this.scene && this.scene !== "headless") {
          this.scene.remove(this.debugDrawer.mesh);
        }
        this.backend.setDebugDrawer(null);
        this.debugDrawer.dispose();
      } catch (e) {
        console.warn("[PhantasyPhysics] destroy debug drawer failed", e);
      }
      this.debugDrawer = null;
    }
    try {
      this.collisionEvents.removeAllListeners();
    } catch {
    }
    try {
      this.backend.dispose();
    } catch (e) {
      console.warn("[PhantasyPhysics] dispose backend failed", e);
    }
    const api = this.api;
    for (const handle of [this.worldTransform, this.tmpBtVector3, this.tmpBtQuaternion]) {
      if (!handle) {
        continue;
      }
      try {
        api.destroy(handle);
      } catch (e) {
        console.warn("[PhantasyPhysics] destroy temporary handle failed", e);
      }
    }
    this.ccdStartStates.clear();
    this.softRopes.clear();
    this.softRopeEndpoints.clear();
    this.afterPhysicsStepCallbacks.clear();
    this.preStepSlots.clear();
    this.preStepSampledFrame.clear();
    this.worldTransform = void 0;
    this.tmpBtVector3 = void 0;
    this.tmpBtQuaternion = void 0;
    this.earlierDetectedCollisions = [];
    this.scene = null;
  }
};

// PhantasyEngine/src/ThreeEditor/physics-build/dna/PhysicsDnaExporter.ts
import { SimplifyModifier as SimplifyModifier2 } from "three/examples/jsm/modifiers/SimplifyModifier.js";

// PhantasyEngine/src/collideConfig.ts
var collideConfig = {
  ground: { group: 1, mask: -1, userDataTypeFlag: "ground" /* ground */ },
  // group 1 (001), collides with every group (-1)
  barrier: { group: 2, mask: 12, userDataTypeFlag: "levels" /* levels */ },
  // group 2 (010), collides with airplane (4) and liftPayload (8)
  levels: { group: 16, mask: 12, userDataTypeFlag: "levels" /* levels */ },
  // sensor: group 16 (10000), collides with airplane (4) and liftPayload (8)
  airplane: { group: 4, mask: -1, userDataTypeFlag: "airplane" /* airplane */ },
  // group 4 (100), collides with every group (-1)
  liftPayload: { group: 8, mask: 19, userDataTypeFlag: "liftPayload" /* liftPayload */ }
  // group 8 (01000), collides with ground (1), barrier (2) and sensor (16)
};
var LevelSensorThreeLayer = 11;

// PhantasyEngine/src/ThreeEditor/physics-build/constants.ts
var CollisionTypeEnumList = [
  "simple_or_convexMesh" /* simple_or_convexMesh */,
  "simple_or_concaveMesh" /* simple_or_concaveMesh */,
  "simple_or_hull" /* simple_or_hull */,
  "simple_or_HACD" /* simple_or_HACD */,
  "simple_or_VHACD" /* simple_or_VHACD */,
  "simple_or_GImpact" /* simple_or_GImpact */,
  "simple_or_Simplify_convexMesh" /* simple_or_Simplify_convexMesh */,
  "simple_or_BoundingBox" /* simple_or_BoundingBox */,
  "BoundingBox" /* BoundingBox */,
  "None" /* None */,
  "inherit" /* inherit */
];
var skipNameList = [
  "logo-string",
  "logo-s"
];

// PhantasyEngine/src/ThreeEditor/physics-build/physicsConfigInfo.ts
var PhysicsConfigInfo = class _PhysicsConfigInfo {
  collisionType;
  isSensorBox;
  /** 从 mesh.userData 中读取配置，未设置的字段从 parents 继承 */
  static getFromUserData(userData, parents) {
    const info = new _PhysicsConfigInfo();
    if (userData?.collisionType && CollisionTypeEnumList.includes(userData.collisionType)) {
      if (userData.collisionType === "inherit" /* inherit */) {
        info.collisionType = parents?.collisionType;
      } else {
        info.collisionType = userData.collisionType;
      }
    } else {
      info.collisionType = parents?.collisionType;
    }
    if (userData?.isSensorBox !== void 0) {
      info.isSensorBox = userData.isSensorBox;
    } else {
      info.isSensorBox = parents?.isSensorBox;
    }
    return info;
  }
  /**
   * 将当前物理配置向下传播到子对象的 userData 上。
   * overwrite=false 时仅在子对象未自行设置碰撞配置时才写入（非覆盖继承）。
   */
  setChildrenUserData(o, overwrite = false) {
    if (!o.userData) {
      o.userData = {};
    }
    if (overwrite) {
      if (this.collisionType !== void 0 && this.collisionType !== "inherit" /* inherit */) {
        o.userData.collisionType = this.collisionType;
      }
      if (this.isSensorBox !== void 0) {
        o.userData.isSensorBox = this.isSensorBox;
      }
    } else {
      if ((o.userData?.collisionType === void 0 || o.userData?.collisionType === "inherit" /* inherit */) && o.userData?.isSensorBox === void 0) {
        if (this.collisionType !== void 0 && this.collisionType !== "inherit" /* inherit */) {
          o.userData.collisionType = this.collisionType;
        }
        if (this.isSensorBox !== void 0) {
          o.userData.isSensorBox = this.isSensorBox;
        }
      }
    }
  }
  /**
   * Bullet3 碰撞标志位：
   *   - 普通地面/障碍物 → STATIC_OBJECT(1)，完全静态不可移动
   *   - 传感器区域 → STATIC_OBJECT(1) | KINEMATIC_OBJECT(4) = 5，
   *     标记为运动学物体使其不受物理力影响，同时仍能触发碰撞回调
   */
  get collisionFlags() {
    return this.isSensorBox ? 4 + 1 : 1;
  }
  get collisionConfig() {
    if (this.isSensorBox) {
      return collideConfig.levels;
    } else {
      return collideConfig.ground;
    }
  }
  get collisionMask() {
    return this.collisionConfig.mask;
  }
  get collisionGroup() {
    return this.collisionConfig.group;
  }
  get userDataTypeFlag() {
    return this.collisionConfig.userDataTypeFlag;
  }
  configUserDataTypeFlag(m) {
    if (!m.userData) {
      m.userData = {};
    }
    m.userData["collideTypeFlag"] = this.userDataTypeFlag;
  }
  isLevelSensor() {
    return !!this.isSensorBox;
  }
  // isBoundingBox() {
  //     return this.collisionType === CollisionTypeEnum.BoundingBox
  //         || this.collisionType === CollisionTypeEnum.simple_or_BoundingBox
  //         || !CollisionTypeEnumList.includes(this.collisionType as CollisionTypeEnum)
  //         ;
  // }
  // get shape() {
  //     switch (this.collisionType) {
  //         case CollisionTypeEnum.simple_or_convexMesh:
  //             return 'convexMesh';
  //         case CollisionTypeEnum.simple_or_concaveMesh:
  //             return 'concaveMesh';
  //         case CollisionTypeEnum.simple_or_hull:
  //             return 'hull';
  //         case CollisionTypeEnum.simple_or_HACD:
  //             return 'hacd';
  //         case CollisionTypeEnum.simple_or_BoundingBox:
  //         case CollisionTypeEnum.BoundingBox:
  //             // never go there
  //             return undefined;
  //         case CollisionTypeEnum.None:
  //             return undefined;
  //         default: {
  //             // never go there
  //             return undefined;
  //         }
  //     }
  // }
};

// PhantasyEngine/src/ThreeEditor/physics-build/ScenePhysicsBuildKernel.ts
import * as THREE3 from "three";
import { SimplifyModifier } from "three/examples/jsm/modifiers/SimplifyModifier.js";

// PhantasyEngine/src/ThreeEditor/physics-build/geometry.ts
import * as THREE2 from "three";
function getDataFromGeometry(geometry) {
  const position = geometry.getAttribute("position");
  const vertices = [];
  for (let i = 0; i < position.count; i++) {
    const vertex = new THREE2.Vector3();
    vertex.fromBufferAttribute(position, i);
    vertices.push(vertex);
  }
  let indices = [];
  if (geometry.index) {
    indices = Array.from(geometry.index.array);
  } else if (geometry.attributes.index) {
    indices = Array.from(geometry.attributes.index.array);
  } else if (geometry.index === null) {
    for (let i = 0; i < vertices.length; i++) {
      indices.push(i);
    }
  }
  return { vertices: Array.from(position.array), indices };
}
function readShapeHullVertices(shapeHull, ammo) {
  const vertexPtr = ammo.getPointer(shapeHull.getVertexPointer());
  const numVertices = shapeHull.numVertices();
  const baseIndex = vertexPtr >> 2;
  const points = [];
  for (let i = 0; i < numVertices; i++) {
    const offset = baseIndex + i * 4;
    points.push(ammo.HEAPF32[offset], ammo.HEAPF32[offset + 1], ammo.HEAPF32[offset + 2]);
  }
  return points;
}
function create_hull_shape(ammo, vertices, localScale = new THREE2.Vector3(1, 1, 1), margin = 0.04) {
  const btVertex = new ammo.btVector3();
  const originalHull = new ammo.btConvexHullShape();
  originalHull.setMargin(margin);
  for (let i = 0; i < vertices.length; i += 3) {
    btVertex.setValue(vertices[i + 0], vertices[i + 1], vertices[i + 2]);
    originalHull.addPoint(btVertex, i + 3 >= vertices.length);
  }
  originalHull.recalcLocalAabb();
  let collisionShape = originalHull;
  if (originalHull.getNumVertices() >= 100) {
    const shapeHull = new ammo.btShapeHull(originalHull);
    shapeHull.buildHull(margin);
    ammo.destroy(originalHull);
    const simplifiedVertices = readShapeHullVertices(shapeHull, ammo);
    collisionShape = new ammo.btConvexHullShape(
      simplifiedVertices,
      shapeHull.numVertices()
    );
    ammo.destroy(shapeHull);
  }
  const scale = new ammo.btVector3(localScale.x, localScale.y, localScale.z);
  collisionShape.setLocalScaling(scale);
  ammo.destroy(scale);
  collisionShape.initializePolyhedralFeatures(0);
  ammo.destroy(btVertex);
  return collisionShape;
}
function createMeshFromData(data, colorIndex) {
  const colors = [
    "#D24C9B",
    "#6FC6B5",
    "#FCEB07",
    "#EE336A",
    "#91479C",
    "#AFD037",
    "#EE3F22",
    "#6952A2",
    "#F68C1E",
    "#60BA46"
  ];
  const group = new THREE2.Group();
  data.forEach((v, i) => {
    const geometry = new THREE2.BufferGeometry();
    const points = [];
    for (let i2 = 0; i2 < v.vertices.length; i2 += 3) {
      points.push(new THREE2.Vector3(v.vertices[i2 + 0], v.vertices[i2 + 1], v.vertices[i2 + 2]));
    }
    geometry.setFromPoints(points);
    geometry.setIndex(v.indices);
    const object = new THREE2.Mesh(
      geometry,
      new THREE2.MeshBasicMaterial({ color: colors[(i + colorIndex) % 6], side: THREE2.DoubleSide })
    );
    const edges = new THREE2.EdgesGeometry(geometry);
    const line = new THREE2.LineSegments(edges, new THREE2.LineBasicMaterial({ color: "#36454F" }));
    group.add(object);
    group.add(line);
  });
  return group;
}

// PhantasyEngine/src/ThreeEditor/MapV3ThreeMapUserDataType.ts
function checkIsMapV3ThreeMapUserData_ForceNotSimpleCollisionType(data) {
  return data && typeof data === "object" && ("forceNotSimpleCollisionType" in data ? !!data.forceNotSimpleCollisionType : false);
}
function isMapV3ThreeMapUserDataTypeFly(data) {
  return data && typeof data === "object" && "isFly" in data && typeof data.isFly === "boolean" && "flyPort" in data && typeof data.flyPort === "string" && "flyType" in data && typeof data.flyType === "string" && ("collisionType" in data ? typeof data.collisionType === "string" : true);
}
function isMapV3ThreeMapUserDataTypeLiftable(data) {
  return data && typeof data === "object" && data.isLiftable === true;
}
function isMapV3ThreeMapUserDataTypeSoftRope(data) {
  return data && typeof data === "object" && data.isSoftRope === true;
}
var flyModelList = [
  { title: "\u65E0\u4EBA\u673A 1", file: "FH0A.glb.json", flyType: "FH0A", resizeX: 0.01, resizeY: 0.01, resizeZ: 0.01 }
];
var FlyTypeEnum = flyModelList.map((T) => T.flyType);

// PhantasyEngine/src/ThreeEditor/physics-build/ScenePhysicsBuildKernel.ts
var ScenePhysicsBuildKernel = class {
  constructor(ctx) {
    this.ctx = ctx;
  }
  ctx;
  async addMeshPhysics(M, physicsConfigInfo) {
    const gen = this.ctx.getLoadGeneration();
    if (this.ctx.isStale(gen)) {
      return;
    }
    if (physicsConfigInfo.collisionType === "None" /* None */) {
      return;
    }
    const addAabbBox = () => {
      console.log("addAabbBox");
      M.geometry.computeBoundingBox();
      const box3 = M.geometry.boundingBox;
      const whd = new THREE3.Vector3();
      box3.getSize(whd);
      const compound = [
        {
          shape: "box",
          width: whd.x,
          height: whd.y,
          depth: whd.z,
          x: (box3.max.x + box3.min.x) / 2,
          y: (box3.max.y + box3.min.y) / 2,
          z: (box3.max.z + box3.min.z) / 2
        }
      ];
      this.ctx.sink.add.existing(M, {
        compound,
        collisionFlags: physicsConfigInfo.collisionFlags,
        mass: 0,
        collisionGroup: physicsConfigInfo.collisionGroup,
        collisionMask: physicsConfigInfo.collisionMask
      });
    };
    const addBoundingBox = () => {
      const box3 = new THREE3.Box3();
      box3.setFromObject(M);
      box3.applyMatrix4(M.matrixWorld.clone().invert());
      const whd = new THREE3.Vector3();
      box3.getSize(whd);
      const compound = [
        {
          shape: "box",
          width: whd.x,
          height: whd.y,
          depth: whd.z,
          x: (box3.max.x + box3.min.x) / 2,
          y: (box3.max.y + box3.min.y) / 2,
          z: (box3.max.z + box3.min.z) / 2
        }
      ];
      console.log("compound", compound);
      this.ctx.sink.add.existing(M, {
        compound,
        collisionFlags: physicsConfigInfo.collisionFlags,
        mass: 0,
        collisionGroup: physicsConfigInfo.collisionGroup,
        collisionMask: physicsConfigInfo.collisionMask
      });
    };
    const add_convexMesh = async () => {
      this.ctx.sink.add.existing(M, {
        shape: "convexMesh",
        collisionFlags: physicsConfigInfo.collisionFlags,
        mass: 0,
        collisionGroup: physicsConfigInfo.collisionGroup,
        collisionMask: physicsConfigInfo.collisionMask
      });
    };
    const add_concaveMesh = async () => {
      this.ctx.sink.add.existing(M, {
        shape: "concaveMesh",
        collisionFlags: physicsConfigInfo.collisionFlags,
        mass: 0,
        collisionGroup: physicsConfigInfo.collisionGroup,
        collisionMask: physicsConfigInfo.collisionMask
      });
    };
    const add_gimpact = async () => {
      const collisionShape = this.ctx.sink.createCollisionShape("gimpact", {}, M);
      const localTransform = this.ctx.sink.applyPosQuatScaleMargin(
        collisionShape,
        M.position.clone(),
        M.quaternion.clone(),
        M.scale
      );
      const rigidBody = this.ctx.sink.collisionShapeToRigidBody(
        collisionShape,
        localTransform,
        0,
        false
      );
      this.ctx.sink.addRigidBodyToWorld(
        M,
        rigidBody,
        physicsConfigInfo.collisionFlags,
        physicsConfigInfo.collisionGroup,
        physicsConfigInfo.collisionMask
      );
    };
    const add_hacd = async () => {
      this.ctx.sink.add.existing(M, {
        shape: "hacd",
        collisionFlags: physicsConfigInfo.collisionFlags,
        mass: 0,
        collisionGroup: physicsConfigInfo.collisionGroup,
        collisionMask: physicsConfigInfo.collisionMask
      });
    };
    const add_vhacd = async () => {
      if (!this.ctx.getVhacdPool()) {
        console.error("[ThreeEditorDecoder] add_vhacd no vhacd worker.");
        addBoundingBox();
        return;
      }
      const data = getDataFromGeometry(M.geometry);
      const vhacdResult = await this.ctx.awaitWithAbort(
        this.ctx.getVhacdPool().getApi().compute_vhacd(data.vertices, data.indices, 32)
      );
      if (vhacdResult.aborted || this.ctx.isStale(gen)) {
        return;
      }
      if (vhacdResult.error) {
        throw vhacdResult.error;
      }
      const computed_data = vhacdResult.value;
      if (this.ctx.isStale(gen)) {
        return;
      }
      const mm = [];
      const mMesh = [];
      const mShape = [];
      for (const [index, data2] of computed_data.entries()) {
        const meshG = createMeshFromData([data2], index);
        meshG.position.fromArray(M.position.toArray());
        mMesh.push(meshG);
        mShape.push(...meshG.children.map((T) => {
          if (T.isMesh) {
            return this.ctx.sink.createCollisionShape("convexMesh", {}, T);
          }
          return void 0;
        }).filter((T) => T !== void 0));
      }
      const compoundMeshShape = this.ctx.sink.mergeCollisionShapesToCompoundShape(mShape);
      for (const meshG of mMesh) {
        this.ctx.disposeObjectResources(meshG);
      }
      const localTransform = this.ctx.sink.applyPosQuatScaleMargin(
        compoundMeshShape,
        M.position.clone(),
        M.quaternion.clone(),
        M.scale
      );
      const rigidBody = this.ctx.sink.collisionShapeToRigidBody(
        compoundMeshShape,
        localTransform,
        0,
        false
      );
      this.ctx.sink.addRigidBodyToWorld(
        M,
        rigidBody,
        physicsConfigInfo.collisionFlags,
        physicsConfigInfo.collisionGroup,
        physicsConfigInfo.collisionMask
      );
    };
    const add_hull = async () => {
      const addMeshExistWithHull = (physics, mesh) => {
        console.log("add hull", mesh);
        const data = getDataFromGeometry(mesh.geometry);
        const collisionShape = create_hull_shape(this.ctx.ammo, data.vertices, mesh.scale);
        console.log("collisionShape", collisionShape);
        const compoundShape = physics.mergeCollisionShapesToCompoundShape([
          collisionShape
          // deserHull,
        ]);
        const localTransform = physics.applyPosQuatScaleMargin(
          compoundShape,
          mesh.position.clone(),
          mesh.quaternion.clone(),
          mesh.scale
        );
        const rigidBody = physics.collisionShapeToRigidBody(
          compoundShape,
          localTransform,
          0,
          false
        );
        physics.addRigidBodyToWorld(
          mesh,
          rigidBody,
          physicsConfigInfo.collisionFlags,
          physicsConfigInfo.collisionGroup,
          physicsConfigInfo.collisionMask
        );
      };
      addMeshExistWithHull(this.ctx.sink, M);
    };
    const call_SimplifyModifier = (M2, remoteRate = 0.8) => {
      const MM = M2.clone(false);
      console.log("call_SimplifyModifier");
      let geometry = M2.geometry;
      geometry = geometry.clone();
      delete geometry.morphAttributes.position;
      delete geometry.morphAttributes.normal;
      const attributes = geometry.attributes;
      for (const name in attributes) {
        if (name !== "position" && name !== "uv" && name !== "normal" && name !== "tangent" && name !== "color") {
          geometry.deleteAttribute(name);
        }
      }
      const messageData = {
        type: "computeTask",
        attributes: {
          position: geometry.attributes.position.array,
          // Float32Array
          // 如果需要法线、UV等，也在这里添加
          normal: geometry.attributes.normal.array
        },
        index: geometry.index ? geometry.index.array : null
      };
      if (messageData.type === "computeTask") {
        geometry = new THREE3.BufferGeometry();
        const posArray = new Float32Array(messageData.attributes.position);
        geometry.setAttribute("position", new THREE3.BufferAttribute(posArray, 3));
        if (messageData.index) {
          const indexArray = messageData.index instanceof Uint16Array ? new Uint16Array(messageData.index) : new Uint32Array(messageData.index);
          geometry.setIndex(new THREE3.BufferAttribute(indexArray, 1));
        }
        geometry.computeVertexNormals();
        geometry.computeBoundingBox();
      }
      const modifier = new SimplifyModifier();
      let count = Math.floor(MM.geometry.attributes.position.count * remoteRate);
      const miniCount = 3 * 16;
      if (MM.geometry.attributes.position.count - count <= miniCount) {
        count = Math.min(M2.geometry.attributes.position.count, miniCount);
      }
      MM.geometry = modifier.modify(geometry, count);
      return MM;
    };
    const add_Simplify_convexMesh = async (remoteRate = 0.8) => {
      remoteRate;
      const MM = M.clone(false);
      MM.geometry = await this.ctx.simplifyModifier(M, remoteRate);
      if (this.ctx.isStale(gen)) {
        MM.geometry?.dispose?.();
        return;
      }
      const compoundShape = this.ctx.sink.createCollisionShape(
        "convexMesh",
        {},
        MM
      );
      const localTransform = this.ctx.sink.applyPosQuatScaleMargin(
        compoundShape,
        M.position.clone(),
        M.quaternion.clone(),
        M.scale
      );
      const rigidBody = this.ctx.sink.collisionShapeToRigidBody(
        compoundShape,
        localTransform,
        0,
        false
      );
      this.ctx.sink.addRigidBodyToWorld(
        M,
        rigidBody,
        physicsConfigInfo.collisionFlags,
        physicsConfigInfo.collisionGroup,
        physicsConfigInfo.collisionMask
      );
      MM.geometry.dispose();
    };
    if (physicsConfigInfo.collisionType === "BoundingBox" /* BoundingBox */) {
      if (this.ctx.isStale(gen)) {
        return;
      }
      addBoundingBox();
      return;
    }
    const isSimpleCollisionType = [
      "BoxGeometry",
      "SphereGeometry",
      "PlaneGeometry",
      "CylinderGeometry",
      "TorusGeometry"
    ].includes(M.geometry.type);
    const config_by_collision_type = async () => {
      switch (physicsConfigInfo.collisionType) {
        case "simple_or_convexMesh" /* simple_or_convexMesh */:
          await add_convexMesh();
          break;
        case "simple_or_concaveMesh" /* simple_or_concaveMesh */:
          await add_concaveMesh();
          break;
        case "simple_or_hull" /* simple_or_hull */:
          await add_hull();
          break;
        case "simple_or_HACD" /* simple_or_HACD */:
          await add_hacd();
          break;
        case "simple_or_VHACD" /* simple_or_VHACD */:
          await add_vhacd();
          break;
        case "simple_or_GImpact" /* simple_or_GImpact */:
          await add_gimpact();
          break;
        case "simple_or_Simplify_convexMesh" /* simple_or_Simplify_convexMesh */:
          await add_Simplify_convexMesh();
          break;
        case "simple_or_BoundingBox" /* simple_or_BoundingBox */:
        case "BoundingBox" /* BoundingBox */:
          await addBoundingBox();
          break;
        case "None" /* None */:
          break;
        default:
          {
            if (physicsConfigInfo.collisionType !== void 0) {
              console.warn(`[ThreeEditorDecoder] unknown collisionType "${physicsConfigInfo.collisionType}", use "BoundingBox" instead.`, M);
            }
            addBoundingBox();
          }
          break;
      }
    };
    if (checkIsMapV3ThreeMapUserData_ForceNotSimpleCollisionType(M.userData)) {
      await config_by_collision_type();
      if (this.ctx.isStale(gen)) {
        return;
      }
    } else {
      if (isSimpleCollisionType) {
        this.ctx.sink.add.existing(M, {
          collisionFlags: physicsConfigInfo.collisionFlags,
          mass: 0,
          collisionGroup: physicsConfigInfo.collisionGroup,
          collisionMask: physicsConfigInfo.collisionMask
        });
      } else {
        await config_by_collision_type();
        if (this.ctx.isStale(gen)) {
          return;
        }
      }
    }
    physicsConfigInfo.configUserDataTypeFlag(M);
  }
};

// PhantasyEngine/src/ThreeEditor/physics-build/ScenePhysicsBuildAdapter.ts
var import_map_right = __toESM(require_lib178());
import * as THREE4 from "three";
import { Quaternion as Quaternion3 } from "three";
var ScenePhysicsBuildAdapter = class {
  constructor(host) {
    this.host = host;
  }
  host;
  async convertSceneToPhysics() {
    const gen = this.host.getLoadGeneration();
    await this.host.initVhacd();
    if (this.host.isStale(gen)) {
      return;
    }
    console.log("[ThreeEditorDecoder] covertSceneToPhysics", this.host.scene);
    const rootChildren = this.host.scene.children;
    for (const T of rootChildren.filter((T2) => T2.isMesh)) {
      if (this.host.isStale(gen)) {
        return;
      }
      if (!await this.host.checkNeedTimeoutNotice()) {
        console.log("[ThreeEditorDecoder] covertSceneToPhysics timeout, stop load.");
        return;
      }
      if (this.host.isStale(gen)) {
        return;
      }
      console.log(T);
      const M = T;
      if (M?.userData?.isFly) {
        console.log("isFlyMesh", M, this.host.isFlyMesh(M));
      }
      if (this.host.isFlyMesh(M)) {
        await this.host.processFly(M);
        continue;
      }
      if (skipNameList.includes(M.name)) {
        continue;
      }
      if (isMapV3ThreeMapUserDataTypeSoftRope(M.userData)) {
        await this.host.processSoftRopeRoot(M);
        if (this.host.isStale(gen)) {
          return;
        }
        await this.host.loadProgressMeshPlus();
        if (this.host.isStale(gen)) {
          return;
        }
        await this.host.sleep(1);
        continue;
      }
      if (isMapV3ThreeMapUserDataTypeLiftable(M.userData)) {
        const consumed = await this.host.processLiftableRoot(M);
        if (this.host.isStale(gen)) {
          return;
        }
        if (consumed) {
          await this.host.loadProgressMeshPlus();
          if (this.host.isStale(gen)) {
            return;
          }
          await this.host.sleep(1);
          continue;
        }
      }
      const physicsConfigInfo = PhysicsConfigInfo.getFromUserData(M.userData);
      await this.host.settleMeshNode(M, physicsConfigInfo, 1, gen);
    }
    const gList = rootChildren.filter((T) => {
      if (this.host.isExcludedFromGroupTraversal(T)) {
        return false;
      }
      if (this.host.isExcludedFromGroupTraversal(T)) {
        return false;
      }
      if (T?.userData?.skipChildren) {
        return false;
      }
      return T.isGroup || T.children.length > 0;
    });
    while (gList.length > 0) {
      if (this.host.isStale(gen)) {
        return;
      }
      const g = gList.pop();
      if (!g) {
        break;
      }
      if (g?.userData?.isFly) {
        console.log("isFlyMesh", g, this.host.isFlyMesh(g));
      }
      if (this.host.isFlyMesh(g)) {
        await this.host.processFly(g);
        continue;
      }
      if (skipNameList.includes(g.name)) {
        continue;
      }
      if (isMapV3ThreeMapUserDataTypeSoftRope(g.userData)) {
        await this.host.processSoftRopeRoot(g);
        if (this.host.isStale(gen)) {
          return;
        }
        await this.host.loadProgressMeshPlus();
        if (this.host.isStale(gen)) {
          return;
        }
        await this.host.sleep(1);
        continue;
      }
      if (isMapV3ThreeMapUserDataTypeLiftable(g.userData)) {
        const consumed = await this.host.processLiftableRoot(g);
        if (this.host.isStale(gen)) {
          return;
        }
        if (consumed) {
          await this.host.loadProgressMeshPlus();
          if (this.host.isStale(gen)) {
            return;
          }
          await this.host.sleep(1);
          continue;
        }
      }
      const gChildren = g.children.filter((T) => !T?.userData?.skipChildren);
      const physicsConfigInfoParent = PhysicsConfigInfo.getFromUserData(g.userData);
      if (!await this.host.checkNeedTimeoutNotice()) {
        console.log("[ThreeEditorDecoder] covertSceneToPhysics timeout, stop load.");
        return;
      }
      if (this.host.isStale(gen)) {
        return;
      }
      try {
        const r = await Promise.allSettled((0, import_map_right.default)(gChildren, async (_T, i) => {
          if (this.host.isStale(gen)) {
            return;
          }
          const T = gChildren[i];
          physicsConfigInfoParent.setChildrenUserData(T);
          console.log(T);
          if (skipNameList.includes(T.name)) {
            return;
          }
          const worldQuaternion = new Quaternion3();
          const worldScale = new THREE4.Vector3();
          const worldPos = new THREE4.Vector3();
          T.getWorldQuaternion(worldQuaternion);
          T.getWorldScale(worldScale);
          T.getWorldPosition(worldPos);
          g.remove(T);
          T.position.set(
            worldPos.x,
            worldPos.y,
            worldPos.z
          );
          T.quaternion.set(
            worldQuaternion.x,
            worldQuaternion.y,
            worldQuaternion.z,
            worldQuaternion.w
          );
          T.scale.set(
            worldScale.x,
            worldScale.y,
            worldScale.z
          );
          T.updateMatrixWorld(true);
          if (isMapV3ThreeMapUserDataTypeSoftRope(T.userData)) {
            await this.host.processSoftRopeRoot(T);
            if (this.host.isStale(gen)) {
              return;
            }
            await this.host.loadProgressMeshPlus();
            if (this.host.isStale(gen)) {
              return;
            }
            await this.host.sleep(1);
            return;
          }
          if (isMapV3ThreeMapUserDataTypeLiftable(T.userData)) {
            const consumed = await this.host.processLiftableRoot(T);
            if (this.host.isStale(gen)) {
              return;
            }
            if (consumed) {
              await this.host.loadProgressMeshPlus();
              if (this.host.isStale(gen)) {
                return;
              }
              await this.host.sleep(1);
              return;
            }
          }
          const physicsConfigInfo = PhysicsConfigInfo.getFromUserData(T.userData);
          if (T.isGroup) {
            gList.push(T);
            return;
          }
          this.host.scene.add(T);
          if (T.children.length > 0) {
            gList.push(T);
          }
          if (T.isMesh) {
            const M = T;
            await this.host.settleMeshNode(M, physicsConfigInfo, 2, gen);
          }
        }));
        for (const item of r) {
          if (item.status === "rejected") {
            console.error("covertSceneToPhysics error in group children loop item:", item.reason, g);
          }
        }
        if (this.host.isStale(gen)) {
          return;
        }
      } catch (e) {
        console.error("covertSceneToPhysics error in group children loop:", e, g);
      }
    }
    console.log("rootChildren", rootChildren);
  }
};

// PhantasyEngine/src/ThreeEditor/physics-build/dna/digest.ts
async function sha256Hex(data) {
  const source = data instanceof Uint8Array ? data : new Uint8Array(data);
  const subtle = globalThis.crypto?.subtle;
  if (!subtle || typeof subtle.digest !== "function") {
    throw new Error("[physics-bake] \u5F53\u524D\u73AF\u5883\u4E0D\u53EF\u7528 crypto.subtle\uFF0C\u65E0\u6CD5\u8BA1\u7B97 SHA-256\uFF08\u9700\u8981\u5B89\u5168\u4E0A\u4E0B\u6587\uFF09");
  }
  const copy = new Uint8Array(source.byteLength);
  copy.set(source);
  const digest = await subtle.digest("SHA-256", copy.buffer);
  const bytes = new Uint8Array(digest);
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out;
}
function deriveAmmoBuildId(basePath) {
  const normalized = String(basePath || "").replace(/[\\/]+$/, "");
  const segs = normalized.split(/[\\/]/).filter(Boolean);
  return segs.length > 0 ? segs[segs.length - 1] : "unknown";
}

// PhantasyEngine/src/ThreeEditor/physics-build/dna/PhysicsBakeZip.ts
var import_jszip = __toESM(require_jszip_min());
var PHYSICS_BAKE_SCENE_METERS_PER_UNIT = 0.1;
async function createPhysicsBakeZip(input) {
  const encoder = new TextEncoder();
  const projectBytes = input.projectBytes instanceof Uint8Array ? input.projectBytes : new Uint8Array(input.projectBytes);
  const projectSha256 = await sha256Hex(projectBytes);
  if (input.metadata?.sourceScene?.sha256 && input.metadata.sourceScene.sha256 !== projectSha256) {
    throw new Error("[physics-bake] project.json \u4E0E bake.json sourceScene.sha256 \u4E0D\u4E00\u81F4");
  }
  const metadataJson = encoder.encode(JSON.stringify(input.metadata, null, 2));
  const entries = [
    { path: "project.json", kind: "project", schemaVersion: 1, bytes: projectBytes.byteLength, sha256: projectSha256 },
    { path: "physics/scene.dna", kind: "physics", schemaVersion: 1, bytes: input.dna.byteLength, sha256: await sha256Hex(input.dna) },
    { path: "physics/bake.json", kind: "physicsMetadata", schemaVersion: 1, bytes: metadataJson.byteLength, sha256: await sha256Hex(metadataJson) }
  ];
  const manifest = {
    schemaVersion: 1,
    format: "pt3-bake-package",
    packageId: `bake-${projectSha256.slice(0, 16)}`,
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    generator: input.generator ?? { name: "phantasy-island-physics-bake", version: "1.0.0" },
    units: { metersPerSceneUnit: PHYSICS_BAKE_SCENE_METERS_PER_UNIT },
    entries
  };
  const manifestJson = encoder.encode(JSON.stringify(manifest, null, 2));
  const zip = new import_jszip.default();
  zip.file("manifest.json", manifestJson);
  zip.file("project.json", projectBytes);
  zip.file("physics/scene.dna", input.dna);
  zip.file("physics/bake.json", metadataJson);
  const bytes = await zip.generateAsync({
    type: "uint8array",
    compression: "DEFLATE",
    compressionOptions: { level: 6 }
  });
  return { bytes, manifest };
}
function readZipEntry(zip, path) {
  const file = zip.file(path);
  if (!file) {
    throw new Error(`[physics-bake] \u70D8\u7119\u5305\u7F3A\u5C11\u6587\u4EF6\uFF1A${path}`);
  }
  return file;
}
function isPhysicsBakeZipBytes(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  return bytes.byteLength >= 4 && bytes[0] === 80 && bytes[1] === 75 && (bytes[2] === 3 || bytes[2] === 5 || bytes[2] === 7);
}
async function unpackPhysicsBakeZip(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  if (bytes.byteLength === 0) {
    throw new Error("[physics-bake] \u70D8\u7119\u5305\u4E3A\u7A7A");
  }
  if (!isPhysicsBakeZipBytes(bytes)) {
    throw new Error("[physics-bake] \u4E0D\u662F\u6709\u6548\u7684 .zip.pt3 \u70D8\u7119\u5305\uFF08\u7F3A\u5C11 ZIP \u6587\u4EF6\u5934\uFF09");
  }
  let zip;
  try {
    zip = await import_jszip.default.loadAsync(bytes);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`[physics-bake] \u65E0\u6CD5\u89E3\u6790 .zip.pt3\uFF08ZIP \u89E3\u538B\u5931\u8D25\uFF09\uFF1A${reason}`);
  }
  const decoder = new TextDecoder();
  const manifestBytes = await readZipEntry(zip, "manifest.json").async("uint8array");
  let manifest;
  try {
    manifest = JSON.parse(decoder.decode(manifestBytes));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`[physics-bake] manifest.json \u4E0D\u662F\u6709\u6548\u7684 JSON\uFF1A${reason}`);
  }
  if (!manifest || manifest.format !== "pt3-bake-package") {
    throw new Error(`[physics-bake] \u4E0D\u652F\u6301\u7684\u70D8\u7119\u5305\u683C\u5F0F\uFF1A${manifest && manifest.format}\uFF08\u671F\u671B pt3-bake-package\uFF09`);
  }
  if (manifest.schemaVersion !== 1) {
    throw new Error(`[physics-bake] \u4E0D\u652F\u6301\u7684\u70D8\u7119\u5305 schemaVersion\uFF1A${manifest.schemaVersion}\uFF08\u671F\u671B 1\uFF09`);
  }
  if (!Array.isArray(manifest.entries)) {
    throw new Error("[physics-bake] manifest.json \u7F3A\u5C11 entries \u5217\u8868");
  }
  const requiredPaths = ["project.json", "physics/scene.dna", "physics/bake.json"];
  for (const path of requiredPaths) {
    if (!manifest.entries.some((entry) => entry && entry.path === path)) {
      throw new Error(`[physics-bake] manifest.json \u7F3A\u5C11\u6761\u76EE\uFF1A${path}`);
    }
  }
  const dataByPath = /* @__PURE__ */ new Map();
  for (const entry of manifest.entries) {
    if (!entry || typeof entry.path !== "string" || entry.path.length === 0) {
      throw new Error("[physics-bake] manifest.json \u7684 entries \u5B58\u5728\u65E0\u6548\u6761\u76EE");
    }
    const data = await readZipEntry(zip, entry.path).async("uint8array");
    dataByPath.set(entry.path, data);
    if (typeof entry.bytes === "number" && data.byteLength !== entry.bytes) {
      throw new Error(`[physics-bake] ${entry.path} \u5927\u5C0F\u4E0E manifest.json \u4E0D\u4E00\u81F4\uFF08\u5B9E\u9645 ${data.byteLength}\uFF0C\u58F0\u660E ${entry.bytes}\uFF09`);
    }
    if (typeof entry.sha256 === "string" && entry.sha256.length > 0) {
      const actual = await sha256Hex(data);
      if (actual !== entry.sha256) {
        throw new Error(`[physics-bake] ${entry.path} \u54C8\u5E0C\u4E0E manifest.json \u4E0D\u4E00\u81F4`);
      }
    }
  }
  const projectBytes = dataByPath.get("project.json");
  const dna = dataByPath.get("physics/scene.dna");
  const metadataBytes = dataByPath.get("physics/bake.json");
  let metadata;
  try {
    metadata = JSON.parse(decoder.decode(metadataBytes));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`[physics-bake] physics/bake.json \u4E0D\u662F\u6709\u6548\u7684 JSON\uFF1A${reason}`);
  }
  if (!metadata || typeof metadata !== "object") {
    throw new Error("[physics-bake] physics/bake.json \u5185\u5BB9\u65E0\u6548");
  }
  return { manifest, projectBytes, dna, metadata };
}
async function readProjectFromPhysicsBakeZip(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  if (bytes.byteLength === 0) {
    throw new Error("[physics-bake] \u70D8\u7119\u5305\u4E3A\u7A7A");
  }
  if (!isPhysicsBakeZipBytes(bytes)) {
    throw new Error("[physics-bake] \u4E0D\u662F\u6709\u6548\u7684 .zip.pt3 \u70D8\u7119\u5305\uFF08\u7F3A\u5C11 ZIP \u6587\u4EF6\u5934\uFF09");
  }
  let zip;
  try {
    zip = await import_jszip.default.loadAsync(bytes);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`[physics-bake] \u65E0\u6CD5\u89E3\u6790 .zip.pt3\uFF08ZIP \u89E3\u538B\u5931\u8D25\uFF09\uFF1A${reason}`);
  }
  const projectBytes = await readZipEntry(zip, "project.json").async("uint8array");
  let projectJson;
  try {
    projectJson = JSON.parse(new TextDecoder().decode(projectBytes));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`[physics-bake] project.json \u4E0D\u662F\u6709\u6548\u7684 JSON\uFF1A${reason}`);
  }
  return { projectBytes, projectJson };
}

// PhantasyEngine/src/ThreeEditor/physics-build/dna/PhysicsDnaExporter.ts
var SHAPE_TYPE_NAMES = {
  0: "box",
  1: "triangle",
  2: "tetrahedron",
  3: "convexTriMesh",
  4: "hull",
  5: "convexPointCloud",
  8: "sphere",
  9: "multiSphere",
  10: "capsule",
  11: "cone",
  12: "convex",
  13: "cylinder",
  14: "uniformScaling",
  16: "compact",
  17: "concave",
  18: "convex2d",
  21: "bvhTriangleMesh",
  22: "scaledTriangleMesh",
  25: "gimpact",
  31: "compound"
};
function createAbortError() {
  if (typeof DOMException !== "undefined") {
    return new DOMException("\u7269\u7406\u70D8\u7119\u5DF2\u53D6\u6D88", "AbortError");
  }
  const err = new Error("\u7269\u7406\u70D8\u7119\u5DF2\u53D6\u6D88");
  err.name = "AbortError";
  return err;
}
function throwIfAborted(signal) {
  if (signal?.aborted) {
    throw createAbortError();
  }
}
function countMeshes(root) {
  let count = 0;
  root.traverse((obj) => {
    if (obj?.isMesh) count++;
  });
  return count;
}
function disposeTempObjectResources(root) {
  if (!root || typeof root.traverse !== "function") return;
  const seen = /* @__PURE__ */ new Set();
  root.traverse((obj) => {
    const geos = Array.isArray(obj.geometry) ? obj.geometry : obj.geometry ? [obj.geometry] : [];
    for (const g of geos) {
      if (g && !seen.has(g)) {
        seen.add(g);
        try {
          g.dispose?.();
        } catch {
        }
      }
    }
    const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
    for (const m of mats) {
      if (m && !seen.has(m)) {
        seen.add(m);
        try {
          m.dispose?.();
        } catch {
        }
      }
    }
  });
}
function createOfflineSimplifier() {
  return async (mesh, remoteRate) => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    let geometry = mesh.geometry.clone();
    delete geometry.morphAttributes.position;
    delete geometry.morphAttributes.normal;
    const attributes = geometry.attributes;
    for (const name in attributes) {
      if (["position", "uv", "normal", "tangent", "color"].indexOf(name) === -1) {
        geometry.deleteAttribute(name);
      }
    }
    const modifier = new SimplifyModifier2();
    let count = Math.floor(geometry.attributes.position.count * remoteRate);
    const miniCount = 3 * 32;
    if (geometry.attributes.position.count - count <= miniCount) {
      count = Math.min(geometry.attributes.position.count, miniCount);
    }
    geometry = modifier.modify(geometry, count);
    return geometry;
  };
}
function createVhacdWorkerPool(workerUrl, signal) {
  const worker = new Worker(String(workerUrl));
  let seq = 0;
  const pending = /* @__PURE__ */ new Map();
  const rejectAll = (err) => {
    for (const p of pending.values()) {
      try {
        p.reject(err);
      } catch {
      }
    }
    pending.clear();
  };
  worker.onmessage = (ev) => {
    const msg = ev.data;
    const entry = pending.get(msg.id);
    if (!entry) return;
    pending.delete(msg.id);
    if (msg.error) {
      entry.reject(new Error(msg.error));
    } else {
      entry.resolve(msg.result);
    }
  };
  worker.onerror = (ev) => {
    rejectAll(new Error(`[physics-bake] VHACD worker error: ${ev.message || "unknown"}`));
  };
  const onAbort = () => {
    rejectAll(createAbortError());
    try {
      worker.terminate();
    } catch {
    }
  };
  signal?.addEventListener("abort", onAbort, { once: true });
  const api = {
    async compute_vhacd(vertices, indices, resolution = 32) {
      if (signal?.aborted) {
        throw createAbortError();
      }
      const id = ++seq;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        worker.postMessage({ id, vertices, indices, resolution });
      });
    }
  };
  const pool = { getApi: () => api };
  let disposed = false;
  return {
    pool,
    dispose: () => {
      if (disposed) return;
      disposed = true;
      signal?.removeEventListener("abort", onAbort);
      rejectAll(new Error("[physics-bake] VHACD worker disposed"));
      try {
        worker.terminate();
      } catch {
      }
    }
  };
}
var OfflinePhysicsBakeHost = class {
  constructor(scene, physics, vhacdPool, signal, onProgress) {
    this.physics = physics;
    this.vhacdPool = vhacdPool;
    this.signal = signal;
    this.onProgress = onProgress;
    this.scene = scene;
    this.totalMeshes = countMeshes(scene);
    this.emitProgress = () => {
      const total = Math.max(1, this.totalMeshes);
      const percent = Math.min(99, Math.round(this.done / total * 100));
      this.onProgress({
        phase: "build",
        percent,
        done: this.done,
        total: this.totalMeshes,
        message: "\u6784\u5EFA\u7269\u7406\u4F53"
      });
    };
    const sink = {
      add: {
        existing: (object, config) => {
          this.physics.addExisting(object, config);
          const body = object?.body;
          if (body && body.ammo) {
            this.captureBody(object, body.ammo);
          }
        }
      },
      createCollisionShape: (shape, params, object) => this.physics.createCollisionShape(shape, params, object),
      mergeCollisionShapesToCompoundShape: (shapes) => this.physics.mergeCollisionShapesToCompoundShape(shapes),
      applyPosQuatScaleMargin: (collisionShape, pos, quat, scale, margin) => this.physics.applyPosQuatScaleMargin(collisionShape, pos, quat, scale, margin),
      collisionShapeToRigidBody: (collisionShape, localTransform, mass, disableDeactivation) => this.physics.collisionShapeToRigidBody(collisionShape, localTransform, mass, disableDeactivation),
      addRigidBodyToWorld: (object, rigidBody, collisionFlags, collisionGroup, collisionMask, offset) => {
        this.captureBody(object, rigidBody);
        return this.physics.addRigidBodyToWorld(object, rigidBody, collisionFlags, collisionGroup, collisionMask, offset);
      }
    };
    const simplify = createOfflineSimplifier();
    const ctx = {
      getLoadGeneration: () => this.generation,
      sink,
      ammo: this.physics.backend.api,
      getVhacdPool: () => this.vhacdPool,
      isStale: (gen) => this.isStale(gen),
      awaitWithAbort: (promise) => this.awaitWithAbort(promise),
      simplifyModifier: (mesh, rate) => simplify(mesh, rate),
      disposeObjectResources: (obj) => disposeTempObjectResources(obj)
    };
    this.kernel = new ScenePhysicsBuildKernel(ctx);
  }
  physics;
  vhacdPool;
  signal;
  onProgress;
  scene;
  nodes = [];
  totalMeshes;
  done = 0;
  nextSeq = 1;
  bodyCount = 0;
  // mapRight 会并发调用多个节点的 settleMeshNode，不能用单个“当前节点”字段归属刚体；以网格对象为键登记待捕获条目。
  pendingEntries = /* @__PURE__ */ new WeakMap();
  // 与运行时同语义的排除集合：运行时成功接管的 liftable 根会被包进 wrapper（后续组遍历排除 wrapper），
  // 软绳根会加入 _softRopeRoots 被排除；离线烘焙不修改临时场景树，因此用此集合在组遍历中跳过这些根。
  // 否则带子对象的根 Mesh（如 isLiftable 的 Box 挂着 lift-cone 子节点）会在阶段一（根层 Mesh）与
  // 阶段二（有 children 的根对象）各记录一次 runtimeOnly，导致 bake.json 节点序列与运行时错位。
  excludedFromGroupTraversal = /* @__PURE__ */ new Set();
  kernel;
  generation = 0;
  emitProgress;
  getStats() {
    return { nodes: this.nodes.length, bodies: this.bodyCount, totalMeshes: this.totalMeshes };
  }
  getLoadGeneration() {
    return this.generation;
  }
  initVhacd() {
    return Promise.resolve();
  }
  isStale(gen) {
    return gen !== this.generation || !!this.signal?.aborted;
  }
  checkNeedTimeoutNotice() {
    return Promise.resolve(!this.signal?.aborted);
  }
  isFlyMesh(m) {
    return isMapV3ThreeMapUserDataTypeFly(m?.userData);
  }
  isExcludedFromGroupTraversal(T) {
    return this.excludedFromGroupTraversal.has(T);
  }
  loadProgressMeshPlus(_c = 1) {
    return Promise.resolve();
  }
  sleep(_ms) {
    return new Promise((resolve) => setTimeout(resolve, 0));
  }
  async processFly(fly) {
    this.recordRuntimeOnly(fly, "fly");
  }
  async processSoftRopeRoot(root) {
    this.recordRuntimeOnly(root, "softRope");
    this.excludedFromGroupTraversal.add(root);
  }
  async processLiftableRoot(root) {
    this.recordRuntimeOnly(root, "liftable");
    this.excludedFromGroupTraversal.add(root);
    return true;
  }
  async settleMeshNode(M, physicsConfigInfo, _phase, gen) {
    if (this.isStale(gen)) return;
    const seq = this.nextSeq++;
    const isNone = physicsConfigInfo.collisionType === "None" /* None */ || physicsConfigInfo.collisionType === "None" /* None */;
    const entry = {
      nodeId: this.makeNodeId(M, seq),
      name: M.name || "",
      role: isNone ? "skip" : physicsConfigInfo.isSensorBox ? "sensor" : "normal",
      collisionType: physicsConfigInfo.collisionType === void 0 ? void 0 : String(physicsConfigInfo.collisionType),
      isSensorBox: !!physicsConfigInfo.isSensorBox,
      bodyIndex: -1,
      collisionGroup: physicsConfigInfo.collisionGroup,
      collisionMask: physicsConfigInfo.collisionMask,
      collisionFlags: physicsConfigInfo.collisionFlags,
      userDataTypeFlag: String(physicsConfigInfo.userDataTypeFlag),
      shapeKind: void 0,
      mass: void 0,
      baked: false
    };
    this.nodes.push(entry);
    this.pendingEntries.set(M, entry);
    try {
      await this.kernel.addMeshPhysics(M, physicsConfigInfo);
    } finally {
      this.pendingEntries.delete(M);
    }
    if (this.isStale(gen)) return;
    if (physicsConfigInfo.isLevelSensor()) M.layers.set(LevelSensorThreeLayer);
    this.done++;
    this.emitProgress();
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
  recordRuntimeOnly(node, runtimeRole) {
    const cfg = PhysicsConfigInfo.getFromUserData(node.userData ?? {});
    const seq = this.nextSeq++;
    const entry = {
      nodeId: this.makeNodeId(node, seq),
      name: node.name || "",
      role: "runtimeOnly",
      runtimeRole,
      collisionType: cfg.collisionType === void 0 ? void 0 : String(cfg.collisionType),
      isSensorBox: !!cfg.isSensorBox,
      bodyIndex: -1,
      collisionGroup: cfg.collisionGroup,
      collisionMask: cfg.collisionMask,
      collisionFlags: cfg.collisionFlags,
      userDataTypeFlag: String(cfg.userDataTypeFlag),
      baked: false
    };
    this.nodes.push(entry);
    this.done++;
    this.emitProgress();
  }
  captureBody(object, rigidBody) {
    const entry = this.pendingEntries.get(object);
    if (!entry || entry.bodyIndex >= 0) return;
    entry.bodyIndex = this.bodyCount;
    this.bodyCount++;
    entry.baked = true;
    try {
      const invMass = rigidBody.getInvMass?.();
      entry.mass = typeof invMass === "number" && invMass > 0 ? 1 / invMass : 0;
    } catch {
    }
    try {
      const shapeType = rigidBody.getCollisionShape?.()?.getShapeType?.();
      if (typeof shapeType === "number") {
        entry.shapeKind = SHAPE_TYPE_NAMES[shapeType] ?? String(shapeType);
      }
    } catch {
    }
  }
  makeNodeId(m, seq) {
    const parts = [];
    let cur = m;
    while (cur && cur !== this.scene) {
      const parent = cur.parent;
      const idx = parent ? parent.children.indexOf(cur) : -1;
      parts.push(idx >= 0 ? String(idx) : "?");
      cur = parent;
    }
    parts.reverse();
    return `${seq}:${parts.join("/")}:${m.name || ""}`;
  }
  async awaitWithAbort(promise) {
    try {
      const value = await promise;
      if (this.isStale(this.generation)) return { aborted: true, value };
      return { aborted: false, value };
    } catch (error) {
      if (this.isStale(this.generation)) return { aborted: true, error };
      return { aborted: false, error };
    }
  }
};
async function bakePhysicsSceneToDna(options) {
  const { scene, sourceScene, ammoBasePath, vhacdWorkerUrl, signal } = options;
  const onProgress = options.onProgress ?? (() => void 0);
  const report = (p) => {
    try {
      onProgress(p);
    } catch {
    }
  };
  throwIfAborted(signal);
  if (!scene || typeof scene.traverse !== "function") {
    throw new Error("[physics-bake] \u7F3A\u5C11\u4E34\u65F6\u573A\u666F scene");
  }
  report({ phase: "prepare", percent: 0, done: 0, total: 0, message: "\u8BA1\u7B97\u6E90\u573A\u666F\u54C8\u5E0C" });
  const sourceSha256 = await sha256Hex(sourceScene.bytes);
  const ammoBuildId = options.ammoBuildId ?? deriveAmmoBuildId(ammoBasePath);
  throwIfAborted(signal);
  const loader = new AmmoLoader({ basePath: ammoBasePath, factory: options.ammoFactory });
  const vhacd = createVhacdWorkerPool(vhacdWorkerUrl, signal);
  let physics;
  try {
    report({ phase: "prepare", percent: 1, done: 0, total: 0, message: "\u521D\u59CB\u5316\u7269\u7406\u5185\u6838\uFF08\u52A0\u8F7D Ammo\uFF09" });
    physics = await PhantasyPhysics.create("headless", { loader });
    throwIfAborted(signal);
    const host = new OfflinePhysicsBakeHost(scene, physics, vhacd.pool, signal, report);
    report({ phase: "build", percent: 2, done: 0, total: host.getStats().totalMeshes, message: "\u904D\u5386\u5E76\u6784\u5EFA\u7269\u7406\u4F53" });
    const adapter = new ScenePhysicsBuildAdapter(host);
    await adapter.convertSceneToPhysics();
    throwIfAborted(signal);
    const stats = host.getStats();
    report({ phase: "export", percent: 99, done: stats.nodes, total: Math.max(1, stats.totalMeshes), message: "\u5BFC\u51FA Bullet DNA" });
    const ammoApi = physics.backend.api;
    const dna = exportScene(ammoApi, physics.physicsWorld, 0);
    const versionFn = ammoApi?._ammo_dna_version;
    const ammoDnaVersion = typeof versionFn === "function" ? Number(versionFn()) : 0;
    const metadata = {
      schemaVersion: 1,
      ammoDnaVersion,
      ammoBuildId,
      sourceScene: { file: sourceScene.file, sha256: sourceSha256 },
      traversalVersion: 1,
      nodes: host.nodes
    };
    report({ phase: "export", percent: 100, done: stats.nodes, total: Math.max(1, stats.totalMeshes), message: "\u7269\u7406\u6570\u636E\u5BFC\u51FA\u5B8C\u6210" });
    return { dna, metadata, stats };
  } finally {
    try {
      vhacd.dispose();
    } catch {
    }
    if (physics) {
      try {
        physics.destroyPhysics();
      } catch (e) {
        console.warn("[physics-bake] destroyPhysics failed", e);
      }
    }
  }
}
async function bakePhysicsSceneToZip(options) {
  const onProgress = options.onProgress ?? (() => void 0);
  const report = (p) => {
    try {
      onProgress(p);
    } catch {
    }
  };
  const result = await bakePhysicsSceneToDna(options);
  throwIfAborted(options.signal);
  report({ phase: "zip", percent: 99, done: result.stats.nodes, total: Math.max(1, result.stats.totalMeshes), message: "\u6253\u5305 zip" });
  const { bytes: zip, manifest } = await createPhysicsBakeZip({
    projectBytes: options.sourceScene.bytes,
    dna: result.dna,
    metadata: result.metadata,
    generator: options.generator
  });
  report({ phase: "done", percent: 100, done: result.stats.nodes, total: Math.max(1, result.stats.totalMeshes), message: "\u5B8C\u6210" });
  return { ...result, zip, manifest };
}
export {
  bakePhysicsSceneToDna,
  bakePhysicsSceneToZip,
  isPhysicsBakeZipBytes,
  readProjectFromPhysicsBakeZip,
  unpackPhysicsBakeZip
};
/*! Bundled license information:

@stdlib/utils/define-property/lib/define_property.js:
@stdlib/utils/define-property/lib/has_define_property_support.js:
@stdlib/assert/has-bigint-support/lib/main.js:
@stdlib/assert/has-bigint-support/lib/index.js:
@stdlib/math/base/special/abs/lib/main.js:
@stdlib/regexp/function-name/lib/main.js:
@stdlib/regexp/function-name/lib/index.js:
@stdlib/assert/is-dataview/lib/main.js:
@stdlib/assert/is-dataview/lib/index.js:
@stdlib/assert/has-dataview-support/lib/dataview.js:
@stdlib/assert/has-dataview-support/lib/main.js:
@stdlib/assert/has-dataview-support/lib/index.js:
@stdlib/array/dataview/lib/main.js:
@stdlib/array/dataview/lib/polyfill.js:
@stdlib/array/dataview/lib/index.js:
@stdlib/bigint/ctor/lib/main.js:
@stdlib/bigint/ctor/lib/index.js:
@stdlib/ndarray/dtypes/lib/enum.js:
@stdlib/ndarray/dtypes/lib/assign.js:
@stdlib/ndarray/orders/lib/enum.js:
@stdlib/ndarray/index-modes/lib/enum.js:
@stdlib/ndarray/base/ctor/lib/meta2dataview.js:
@stdlib/number/float64/base/to-int64-bytes/lib/main.js:
@stdlib/number/float64/base/to-int64-bytes/lib/assign.js:
@stdlib/number/float64/base/to-int64-bytes/lib/index.js:
@stdlib/ndarray/base/ctor/lib/meta2dataview.polyfill.js:
@stdlib/array/base/filled/lib/main.js:
@stdlib/array/base/filled/lib/index.js:
@stdlib/array/base/zeros/lib/main.js:
@stdlib/array/base/zeros/lib/index.js:
@stdlib/complex/float32/real/lib/main.js:
@stdlib/complex/float32/real/lib/index.js:
@stdlib/complex/float32/imag/lib/main.js:
@stdlib/complex/float32/imag/lib/index.js:
@stdlib/strided/base/reinterpret-complex64/lib/main.js:
@stdlib/strided/base/reinterpret-complex64/lib/index.js:
@stdlib/strided/base/reinterpret-complex128/lib/main.js:
@stdlib/strided/base/reinterpret-complex128/lib/index.js:
@stdlib/utils/map-right/lib/ndarray.js:
@stdlib/utils/map-right/lib/array.js:
@stdlib/utils/map-right/lib/main.js:
@stdlib/ndarray/base/broadcast-array/lib/main.js:
@stdlib/ndarray/base/broadcast-array/lib/index.js:
@stdlib/utils/map-right/lib/assign.js:
@stdlib/utils/map-right/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2021 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/define-property/lib/builtin.js:
@stdlib/utils/define-property/lib/polyfill.js:
@stdlib/utils/define-property/lib/index.js:
@stdlib/utils/define-nonenumerable-read-only-property/lib/main.js:
@stdlib/utils/define-nonenumerable-read-only-property/lib/index.js:
@stdlib/math/base/special/floor/lib/main.js:
@stdlib/math/base/special/floor/lib/index.js:
@stdlib/math/base/assert/is-integer/lib/main.js:
@stdlib/math/base/assert/is-integer/lib/index.js:
@stdlib/constants/array/max-array-length/lib/index.js:
@stdlib/assert/is-array-like-object/lib/main.js:
@stdlib/assert/is-array-like-object/lib/index.js:
@stdlib/assert/is-boolean/lib/primitive.js:
@stdlib/assert/has-symbol-support/lib/main.js:
@stdlib/assert/has-symbol-support/lib/index.js:
@stdlib/assert/has-tostringtag-support/lib/main.js:
@stdlib/assert/has-tostringtag-support/lib/index.js:
@stdlib/utils/native-class/lib/tostring.js:
@stdlib/utils/native-class/lib/main.js:
@stdlib/assert/has-own-property/lib/main.js:
@stdlib/assert/has-own-property/lib/index.js:
@stdlib/symbol/ctor/lib/main.js:
@stdlib/symbol/ctor/lib/index.js:
@stdlib/utils/native-class/lib/tostringtag.js:
@stdlib/utils/native-class/lib/polyfill.js:
@stdlib/utils/native-class/lib/index.js:
@stdlib/assert/is-boolean/lib/tostring.js:
@stdlib/assert/is-boolean/lib/try2serialize.js:
@stdlib/assert/is-boolean/lib/object.js:
@stdlib/assert/is-boolean/lib/main.js:
@stdlib/assert/is-boolean/lib/index.js:
@stdlib/utils/global/lib/codegen.js:
@stdlib/utils/global/lib/self.js:
@stdlib/utils/global/lib/window.js:
@stdlib/utils/define-nonenumerable-read-only-accessor/lib/main.js:
@stdlib/utils/define-nonenumerable-read-only-accessor/lib/index.js:
@stdlib/ndarray/base/bytes-per-element/lib/main.js:
@stdlib/ndarray/base/bytes-per-element/lib/index.js:
@stdlib/ndarray/base/iteration-order/lib/main.js:
@stdlib/ndarray/base/iteration-order/lib/index.js:
@stdlib/math/base/special/abs/lib/index.js:
@stdlib/ndarray/base/strides2order/lib/main.js:
@stdlib/ndarray/base/strides2order/lib/index.js:
@stdlib/ndarray/base/ctor/lib/is_column_major_contiguous.js:
@stdlib/ndarray/base/ctor/lib/is_row_major_contiguous.js:
@stdlib/ndarray/base/minmax-view-buffer-index/lib/main.js:
@stdlib/ndarray/base/minmax-view-buffer-index/lib/assign.js:
@stdlib/ndarray/base/minmax-view-buffer-index/lib/index.js:
@stdlib/ndarray/base/ctor/lib/is_contiguous.js:
@stdlib/ndarray/base/ctor/lib/copy_flags.js:
@stdlib/ndarray/base/ctor/lib/iget.js:
@stdlib/ndarray/base/ctor/lib/iset.js:
@stdlib/ndarray/base/ctor/lib/set.js:
@stdlib/ndarray/base/ctor/lib/get.js:
@stdlib/complex/float64/real/lib/main.js:
@stdlib/complex/float64/real/lib/index.js:
@stdlib/complex/float64/imag/lib/main.js:
@stdlib/complex/float64/imag/lib/index.js:
@stdlib/ndarray/base/ctor/lib/tojson.js:
@stdlib/assert/is-string/lib/primitive.js:
@stdlib/assert/is-string/lib/valueof.js:
@stdlib/assert/is-string/lib/try2valueof.js:
@stdlib/assert/is-string/lib/object.js:
@stdlib/assert/is-string/lib/main.js:
@stdlib/assert/is-string/lib/index.js:
@stdlib/utils/escape-regexp-string/lib/main.js:
@stdlib/utils/escape-regexp-string/lib/index.js:
@stdlib/utils/type-of/lib/fixtures/re.js:
@stdlib/utils/type-of/lib/fixtures/nodelist.js:
@stdlib/utils/type-of/lib/fixtures/typedarray.js:
@stdlib/utils/type-of/lib/check.js:
@stdlib/regexp/function-name/lib/regexp.js:
@stdlib/assert/is-array/lib/main.js:
@stdlib/assert/is-array/lib/index.js:
@stdlib/assert/tools/array-function/lib/main.js:
@stdlib/assert/tools/array-function/lib/index.js:
@stdlib/assert/is-object-like/lib/main.js:
@stdlib/assert/is-object-like/lib/index.js:
@stdlib/assert/is-buffer/lib/main.js:
@stdlib/assert/is-buffer/lib/index.js:
@stdlib/utils/constructor-name/lib/main.js:
@stdlib/utils/constructor-name/lib/index.js:
@stdlib/utils/type-of/lib/main.js:
@stdlib/utils/type-of/lib/polyfill.js:
@stdlib/utils/type-of/lib/index.js:
@stdlib/assert/is-function/lib/main.js:
@stdlib/assert/is-function/lib/index.js:
@stdlib/assert/is-regexp/lib/exec.js:
@stdlib/assert/is-regexp/lib/try2exec.js:
@stdlib/assert/is-regexp/lib/main.js:
@stdlib/assert/is-regexp/lib/index.js:
@stdlib/string/replace/lib/main.js:
@stdlib/string/replace/lib/index.js:
@stdlib/ndarray/base/ctor/lib/tostring.js:
@stdlib/assert/is-uint8array/lib/main.js:
@stdlib/assert/is-uint8array/lib/index.js:
@stdlib/constants/uint8/max/lib/index.js:
@stdlib/assert/has-uint8array-support/lib/uint8array.js:
@stdlib/assert/has-uint8array-support/lib/main.js:
@stdlib/assert/has-uint8array-support/lib/index.js:
@stdlib/array/uint8/lib/main.js:
@stdlib/array/uint8/lib/polyfill.js:
@stdlib/array/uint8/lib/index.js:
@stdlib/assert/is-uint16array/lib/main.js:
@stdlib/assert/is-uint16array/lib/index.js:
@stdlib/constants/uint16/max/lib/index.js:
@stdlib/assert/has-uint16array-support/lib/uint16array.js:
@stdlib/assert/has-uint16array-support/lib/main.js:
@stdlib/assert/has-uint16array-support/lib/index.js:
@stdlib/array/uint16/lib/main.js:
@stdlib/array/uint16/lib/polyfill.js:
@stdlib/array/uint16/lib/index.js:
@stdlib/assert/is-little-endian/lib/ctors.js:
@stdlib/assert/is-little-endian/lib/main.js:
@stdlib/assert/is-little-endian/lib/index.js:
@stdlib/assert/is-arraybuffer/lib/main.js:
@stdlib/assert/is-arraybuffer/lib/index.js:
@stdlib/assert/is-float64array/lib/main.js:
@stdlib/assert/is-float64array/lib/index.js:
@stdlib/assert/has-float64array-support/lib/float64array.js:
@stdlib/assert/has-float64array-support/lib/main.js:
@stdlib/assert/has-float64array-support/lib/index.js:
@stdlib/array/float64/lib/main.js:
@stdlib/array/float64/lib/polyfill.js:
@stdlib/array/float64/lib/index.js:
@stdlib/assert/has-arraybuffer-support/lib/arraybuffer.js:
@stdlib/assert/has-arraybuffer-support/lib/main.js:
@stdlib/assert/has-arraybuffer-support/lib/index.js:
@stdlib/array/buffer/lib/main.js:
@stdlib/array/buffer/lib/polyfill.js:
@stdlib/array/buffer/lib/index.js:
@stdlib/ndarray/dtypes/lib/main.js:
@stdlib/utils/define-read-only-property/lib/main.js:
@stdlib/utils/define-read-only-property/lib/index.js:
@stdlib/utils/keys/lib/builtin.js:
@stdlib/utils/keys/lib/has_arguments_bug.js:
@stdlib/utils/keys/lib/has_builtin.js:
@stdlib/assert/is-arguments/lib/main.js:
@stdlib/assert/is-arguments/lib/detect.js:
@stdlib/assert/is-number/lib/primitive.js:
@stdlib/number/ctor/lib/main.js:
@stdlib/number/ctor/lib/index.js:
@stdlib/assert/is-number/lib/tostring.js:
@stdlib/assert/is-number/lib/try2serialize.js:
@stdlib/assert/is-number/lib/object.js:
@stdlib/assert/is-number/lib/main.js:
@stdlib/assert/is-number/lib/index.js:
@stdlib/math/base/assert/is-nan/lib/main.js:
@stdlib/math/base/assert/is-nan/lib/index.js:
@stdlib/assert/is-nan/lib/primitive.js:
@stdlib/assert/is-nan/lib/object.js:
@stdlib/assert/is-nan/lib/main.js:
@stdlib/assert/is-nan/lib/index.js:
@stdlib/constants/float64/pinf/lib/index.js:
@stdlib/constants/float64/ninf/lib/index.js:
@stdlib/assert/is-integer/lib/integer.js:
@stdlib/assert/is-integer/lib/primitive.js:
@stdlib/assert/is-integer/lib/object.js:
@stdlib/assert/is-integer/lib/main.js:
@stdlib/assert/is-integer/lib/index.js:
@stdlib/assert/is-enumerable-property/lib/native.js:
@stdlib/assert/is-enumerable-property/lib/has_string_enumerability_bug.js:
@stdlib/assert/is-enumerable-property/lib/main.js:
@stdlib/assert/is-enumerable-property/lib/index.js:
@stdlib/constants/uint32/max/lib/index.js:
@stdlib/assert/is-arguments/lib/polyfill.js:
@stdlib/assert/is-arguments/lib/index.js:
@stdlib/utils/keys/lib/builtin_wrapper.js:
@stdlib/utils/noop/lib/main.js:
@stdlib/utils/noop/lib/index.js:
@stdlib/utils/keys/lib/has_enumerable_prototype_bug.js:
@stdlib/utils/keys/lib/has_non_enumerable_properties_bug.js:
@stdlib/constants/array/max-typed-array-length/lib/index.js:
@stdlib/assert/is-collection/lib/main.js:
@stdlib/assert/is-collection/lib/index.js:
@stdlib/utils/index-of/lib/main.js:
@stdlib/utils/index-of/lib/index.js:
@stdlib/utils/keys/lib/is_constructor_prototype.js:
@stdlib/utils/keys/lib/window.js:
@stdlib/utils/keys/lib/has_automation_equality_bug.js:
@stdlib/utils/keys/lib/has_window.js:
@stdlib/utils/keys/lib/is_constructor_prototype_wrapper.js:
@stdlib/utils/keys/lib/polyfill.js:
@stdlib/utils/keys/lib/main.js:
@stdlib/utils/keys/lib/index.js:
@stdlib/ndarray/dtypes/lib/index.js:
@stdlib/ndarray/orders/lib/main.js:
@stdlib/ndarray/orders/lib/index.js:
@stdlib/ndarray/index-modes/lib/main.js:
@stdlib/ndarray/index-modes/lib/index.js:
@stdlib/ndarray/base/ctor/lib/main.js:
@stdlib/ndarray/base/ctor/lib/index.js:
@stdlib/assert/is-ndarray-like/lib/main.js:
@stdlib/assert/is-ndarray-like/lib/index.js:
@stdlib/ndarray/base/numel/lib/main.js:
@stdlib/ndarray/base/numel/lib/index.js:
@stdlib/ndarray/base/shape2strides/lib/main.js:
@stdlib/ndarray/base/shape2strides/lib/assign.js:
@stdlib/ndarray/base/shape2strides/lib/index.js:
@stdlib/ndarray/base/strides2offset/lib/main.js:
@stdlib/ndarray/base/strides2offset/lib/index.js:
@stdlib/assert/is-float32array/lib/main.js:
@stdlib/assert/is-float32array/lib/index.js:
@stdlib/assert/has-float32array-support/lib/float32array.js:
@stdlib/assert/has-float32array-support/lib/main.js:
@stdlib/assert/has-float32array-support/lib/index.js:
@stdlib/array/float32/lib/main.js:
@stdlib/array/float32/lib/polyfill.js:
@stdlib/array/float32/lib/index.js:
@stdlib/assert/is-uint32array/lib/main.js:
@stdlib/assert/is-uint32array/lib/index.js:
@stdlib/assert/has-uint32array-support/lib/uint32array.js:
@stdlib/assert/has-uint32array-support/lib/main.js:
@stdlib/assert/has-uint32array-support/lib/index.js:
@stdlib/array/uint32/lib/main.js:
@stdlib/array/uint32/lib/polyfill.js:
@stdlib/array/uint32/lib/index.js:
@stdlib/assert/is-int32array/lib/main.js:
@stdlib/assert/is-int32array/lib/index.js:
@stdlib/constants/int32/max/lib/index.js:
@stdlib/constants/int32/min/lib/index.js:
@stdlib/assert/has-int32array-support/lib/int32array.js:
@stdlib/assert/has-int32array-support/lib/main.js:
@stdlib/assert/has-int32array-support/lib/index.js:
@stdlib/array/int32/lib/main.js:
@stdlib/array/int32/lib/polyfill.js:
@stdlib/array/int32/lib/index.js:
@stdlib/assert/is-int16array/lib/main.js:
@stdlib/assert/is-int16array/lib/index.js:
@stdlib/constants/int16/max/lib/index.js:
@stdlib/constants/int16/min/lib/index.js:
@stdlib/assert/has-int16array-support/lib/int16array.js:
@stdlib/assert/has-int16array-support/lib/main.js:
@stdlib/assert/has-int16array-support/lib/index.js:
@stdlib/array/int16/lib/main.js:
@stdlib/array/int16/lib/polyfill.js:
@stdlib/array/int16/lib/index.js:
@stdlib/assert/is-uint8clampedarray/lib/main.js:
@stdlib/assert/is-uint8clampedarray/lib/index.js:
@stdlib/assert/has-uint8clampedarray-support/lib/uint8clampedarray.js:
@stdlib/assert/has-uint8clampedarray-support/lib/main.js:
@stdlib/assert/has-uint8clampedarray-support/lib/index.js:
@stdlib/array/uint8c/lib/main.js:
@stdlib/array/uint8c/lib/polyfill.js:
@stdlib/array/uint8c/lib/index.js:
@stdlib/assert/is-int8array/lib/main.js:
@stdlib/assert/is-int8array/lib/index.js:
@stdlib/constants/int8/max/lib/index.js:
@stdlib/constants/int8/min/lib/index.js:
@stdlib/assert/has-int8array-support/lib/int8array.js:
@stdlib/assert/has-int8array-support/lib/main.js:
@stdlib/assert/has-int8array-support/lib/index.js:
@stdlib/array/int8/lib/main.js:
@stdlib/array/int8/lib/polyfill.js:
@stdlib/array/int8/lib/index.js:
@stdlib/assert/is-nonnegative-integer/lib/primitive.js:
@stdlib/assert/is-nonnegative-integer/lib/object.js:
@stdlib/assert/is-nonnegative-integer/lib/main.js:
@stdlib/assert/is-nonnegative-integer/lib/index.js:
@stdlib/assert/is-object/lib/main.js:
@stdlib/assert/is-object/lib/index.js:
@stdlib/assert/is-string-array/lib/index.js:
@stdlib/complex/float64/ctor/lib/tostring.js:
@stdlib/complex/float64/ctor/lib/tojson.js:
@stdlib/complex/float64/ctor/lib/main.js:
@stdlib/complex/float64/ctor/lib/index.js:
@stdlib/number/float64/base/to-float32/lib/main.js:
@stdlib/number/float64/base/to-float32/lib/polyfill.js:
@stdlib/number/float64/base/to-float32/lib/index.js:
@stdlib/complex/float32/ctor/lib/tostring.js:
@stdlib/complex/float32/ctor/lib/tojson.js:
@stdlib/complex/float32/ctor/lib/main.js:
@stdlib/complex/float32/ctor/lib/index.js:
@stdlib/assert/is-complex-like/lib/main.js:
@stdlib/assert/is-complex-like/lib/index.js:
@stdlib/math/base/assert/is-even/lib/main.js:
@stdlib/math/base/assert/is-even/lib/index.js:
@stdlib/assert/has-iterator-symbol-support/lib/main.js:
@stdlib/assert/has-iterator-symbol-support/lib/index.js:
@stdlib/symbol/iterator/lib/main.js:
@stdlib/symbol/iterator/lib/index.js:
@stdlib/array/complex64/lib/from_iterator.js:
@stdlib/array/complex64/lib/from_iterator_map.js:
@stdlib/array/complex64/lib/from_array.js:
@stdlib/array/complex64/lib/main.js:
@stdlib/array/complex64/lib/index.js:
@stdlib/array/complex128/lib/from_iterator.js:
@stdlib/array/complex128/lib/from_iterator_map.js:
@stdlib/array/complex128/lib/from_array.js:
@stdlib/array/complex128/lib/index.js:
@stdlib/array/dtype/lib/main.js:
@stdlib/array/dtype/lib/index.js:
@stdlib/utils/get-prototype-of/lib/native.js:
@stdlib/utils/get-prototype-of/lib/proto.js:
@stdlib/utils/get-prototype-of/lib/polyfill.js:
@stdlib/utils/get-prototype-of/lib/detect.js:
@stdlib/utils/get-prototype-of/lib/main.js:
@stdlib/utils/get-prototype-of/lib/index.js:
@stdlib/assert/is-plain-object/lib/main.js:
@stdlib/assert/is-plain-object/lib/index.js:
@stdlib/assert/is-array-like/lib/main.js:
@stdlib/assert/is-array-like/lib/index.js:
@stdlib/assert/has-node-buffer-support/lib/buffer.js:
@stdlib/assert/has-node-buffer-support/lib/main.js:
@stdlib/assert/has-node-buffer-support/lib/index.js:
@stdlib/buffer/ctor/lib/main.js:
@stdlib/buffer/ctor/lib/polyfill.js:
@stdlib/buffer/ctor/lib/index.js:
@stdlib/ndarray/base/buffer-ctors/lib/main.js:
@stdlib/ndarray/base/buffer-ctors/lib/index.js:
@stdlib/buffer/alloc-unsafe/lib/has_alloc_unsafe.js:
@stdlib/buffer/alloc-unsafe/lib/main.js:
@stdlib/buffer/alloc-unsafe/lib/polyfill.js:
@stdlib/buffer/alloc-unsafe/lib/index.js:
@stdlib/ndarray/base/buffer/lib/zeros.js:
@stdlib/ndarray/base/buffer/lib/main.js:
@stdlib/ndarray/base/buffer/lib/index.js:
@stdlib/assert/tools/array-like-function/lib/main.js:
@stdlib/assert/tools/array-like-function/lib/index.js:
@stdlib/assert/is-nonnegative-integer-array/lib/index.js:
@stdlib/assert/is-integer-array/lib/index.js:
@stdlib/ndarray/base/assert/is-order/lib/main.js:
@stdlib/ndarray/base/assert/is-order/lib/index.js:
@stdlib/ndarray/base/assert/is-data-type/lib/main.js:
@stdlib/ndarray/base/assert/is-data-type/lib/index.js:
@stdlib/ndarray/base/assert/is-buffer-length-compatible/lib/main.js:
@stdlib/ndarray/base/assert/is-buffer-length-compatible/lib/index.js:
@stdlib/utils/inherit/lib/validate.js:
@stdlib/utils/inherit/lib/native.js:
@stdlib/utils/inherit/lib/polyfill.js:
@stdlib/utils/inherit/lib/detect.js:
@stdlib/utils/inherit/lib/main.js:
@stdlib/utils/inherit/lib/index.js:
@stdlib/ndarray/base/clamp-index/lib/main.js:
@stdlib/ndarray/base/clamp-index/lib/index.js:
@stdlib/ndarray/base/wrap-index/lib/main.js:
@stdlib/ndarray/base/wrap-index/lib/index.js:
@stdlib/ndarray/base/assert/is-index-mode/lib/main.js:
@stdlib/ndarray/base/assert/is-index-mode/lib/index.js:
@stdlib/ndarray/base/ind/lib/main.js:
@stdlib/ndarray/base/ind/lib/index.js:
@stdlib/ndarray/ctor/lib/iget.js:
@stdlib/ndarray/ctor/lib/iset.js:
@stdlib/ndarray/ctor/lib/get.js:
@stdlib/ndarray/ctor/lib/set.js:
@stdlib/ndarray/ctor/lib/copy_array.js:
@stdlib/ndarray/ctor/lib/validate.js:
@stdlib/ndarray/ctor/lib/main.js:
@stdlib/ndarray/ctor/lib/index.js:
@stdlib/ndarray/base/vind2bind/lib/main.js:
@stdlib/ndarray/base/vind2bind/lib/index.js:
@stdlib/utils/property-symbols/lib/has_builtin.js:
@stdlib/utils/property-symbols/lib/builtin.js:
@stdlib/utils/property-symbols/lib/polyfill.js:
@stdlib/utils/property-symbols/lib/index.js:
@stdlib/utils/enumerable-properties/lib/main.js:
@stdlib/utils/enumerable-properties/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-interpolate/lib/is_number.js:
@stdlib/string/base/format-interpolate/lib/zero_pad.js:
@stdlib/string/base/format-interpolate/lib/format_integer.js:
@stdlib/string/base/format-interpolate/lib/is_string.js:
@stdlib/string/base/format-interpolate/lib/format_double.js:
@stdlib/string/base/format-interpolate/lib/space_pad.js:
@stdlib/string/base/format-interpolate/lib/main.js:
@stdlib/string/base/format-interpolate/lib/index.js:
@stdlib/string/base/format-tokenize/lib/main.js:
@stdlib/string/base/format-tokenize/lib/index.js:
@stdlib/string/format/lib/is_string.js:
@stdlib/string/format/lib/main.js:
@stdlib/string/format/lib/index.js:
@stdlib/boolean/ctor/lib/main.js:
@stdlib/boolean/ctor/lib/index.js:
@stdlib/utils/global/lib/global_this.js:
@stdlib/utils/global/lib/browser.js:
@stdlib/string/base/replace/lib/main.js:
@stdlib/string/base/replace/lib/index.js:
@stdlib/array/base/assert/is-accessor-array/lib/main.js:
@stdlib/array/base/assert/is-accessor-array/lib/index.js:
@stdlib/array/base/accessor-getter/lib/main.js:
@stdlib/array/base/accessor-getter/lib/index.js:
@stdlib/array/base/accessor-setter/lib/main.js:
@stdlib/array/base/accessor-setter/lib/index.js:
@stdlib/array/base/getter/lib/main.js:
@stdlib/array/base/getter/lib/index.js:
@stdlib/array/base/setter/lib/main.js:
@stdlib/array/base/setter/lib/index.js:
@stdlib/array/base/copy-indexed/lib/main.js:
@stdlib/array/base/copy-indexed/lib/index.js:
@stdlib/ndarray/base/ndarraylike2object/lib/main.js:
@stdlib/ndarray/base/ndarraylike2object/lib/index.js:
@stdlib/array/base/arraylike2object/lib/main.js:
@stdlib/array/base/arraylike2object/lib/index.js:
@stdlib/object/ctor/lib/main.js:
@stdlib/object/ctor/lib/index.js:
@stdlib/ndarray/zeros/lib/main.js:
@stdlib/ndarray/zeros/lib/index.js:
@stdlib/ndarray/base/maybe-broadcast-array/lib/main.js:
@stdlib/ndarray/base/maybe-broadcast-array/lib/index.js:
@stdlib/ndarray/base/assert/is-read-only/lib/main.js:
@stdlib/ndarray/base/assert/is-read-only/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/blas/base/layouts/lib/main.js:
@stdlib/blas/base/layouts/lib/enum.js:
@stdlib/blas/base/layouts/lib/index.js:
@stdlib/array/dtype/lib/ctor2dtype.js:
@stdlib/array/base/assert/is-complex64array/lib/main.js:
@stdlib/array/base/assert/is-complex64array/lib/index.js:
@stdlib/array/base/assert/is-complex128array/lib/main.js:
@stdlib/array/base/assert/is-complex128array/lib/index.js:
@stdlib/array/complex128/lib/main.js:
@stdlib/array/bool/lib/from_iterator.js:
@stdlib/array/bool/lib/from_iterator_map.js:
@stdlib/array/bool/lib/from_array.js:
@stdlib/array/bool/lib/main.js:
@stdlib/array/bool/lib/index.js:
@stdlib/array/dtype/lib/ctors.js:
@stdlib/array/dtype/lib/dtypes.js:
@stdlib/ndarray/base/buffer-ctors/lib/ctors.js:
@stdlib/ndarray/defaults/lib/main.js:
@stdlib/ndarray/defaults/lib/get.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2024 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/ndarray/base/dtype/lib/main.js:
@stdlib/ndarray/base/dtype/lib/index.js:
@stdlib/ndarray/base/shape/lib/main.js:
@stdlib/ndarray/base/shape/lib/index.js:
@stdlib/ndarray/base/strides/lib/main.js:
@stdlib/ndarray/base/strides/lib/index.js:
@stdlib/ndarray/base/offset/lib/main.js:
@stdlib/ndarray/base/offset/lib/index.js:
@stdlib/ndarray/base/order/lib/main.js:
@stdlib/ndarray/base/order/lib/index.js:
@stdlib/ndarray/base/data-buffer/lib/main.js:
@stdlib/ndarray/base/data-buffer/lib/index.js:
@stdlib/array/base/assert/contains/lib/main.js:
@stdlib/array/base/assert/contains/lib/factory.js:
@stdlib/array/base/assert/contains/lib/index.js:
@stdlib/ndarray/defaults/lib/index.js:
@stdlib/ndarray/base/normalize-index/lib/main.js:
@stdlib/ndarray/base/normalize-index/lib/index.js:
@stdlib/ndarray/base/ind/lib/factory.js:
@stdlib/object/assign/lib/has_object_assign.js:
@stdlib/object/assign/lib/builtin.js:
@stdlib/object/assign/lib/polyfill.js:
@stdlib/object/assign/lib/index.js:
@stdlib/ndarray/base/flags/lib/main.js:
@stdlib/ndarray/base/flags/lib/index.js:
@stdlib/ndarray/base/flag/lib/main.js:
@stdlib/ndarray/base/flag/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2023 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)

jszip/dist/jszip.min.js:
  (*!
  
  JSZip v3.10.1 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>
  
  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
  
  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  *)
*/
