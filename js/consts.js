'use strict';

var WORDS_GIST_ID = 'c381ba451d14c051e0307cea0bb76a92';
var NOTES_GIST_ID = '760f26dee204ed440eed7bf97cf560c6';

var WORDS_FILE_NAME = 'words.json';
var NOTES_FILE_NAME = 'notes.json';

var BASE_API = 'https://api.github.com/gists/';

var HEADERS = {
                'Accept': 'application/vnd.github+json',
                'X-GitHub-Api-Version': '2022-11-28'
              };

var GOOGLE_API_HEADERS = {
	'User-Agent' : 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
}

var GIST_TOKEN_NAME = 'gist_token';

var LOCAL_STORAGE_GIST_WORDS_KEY = 'gist_words';
var LOCAL_STORAGE_GIST_NOTES_KEY = 'gist_notes';

var GAME_WORDS_KEY = 'game_words';
var GAME_VERBS_KEY = 'game_verbs';
var GAME_VERBS_COLUMNS_KEY = 'game_verbs_columns';
var IS_GAME_WITH_CARDS = 'is_game_with_cards';
var PRIMARY_GAME_LANG = 'primary_game_lang';
var IS_DICTATION_WORDS = 'is_dictation_words';
var IS_WRONG_VERBS = 'is_wrong_verbs';

var DICT_LANG_KEY = 'dictLang';

var CSV_FILE_DELIMITER = ';';

var USING_COLUMNS_IN_CSV = new Set(['original', 'translate', 'transcription']);

var setBigFirstLetter = (word) => word.split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');

var langCodeMap = {
    'Английский (GB)' : 'en-GB',
    'Английский (US)' : 'en-US',
    'Немецкий' : 'de',
    'Украинский': 'uk'
}

var pluralFormKey = 'plural';

var gendersColorsWords = {
    'Немецкий': {
                    'die': 'Red',
                    'der': 'Blue',
                    'das': 'Black'
                }
}

var GOOGLE_API_KEY = 'AKfycbzYOnhBQib2cIaOM8XpNrn8g9EzsO8EGyB54rWGfI6kkE14DH7aEB2Ll_abEkMxwdOg';
var GOOGLE_API = (word, target, source) => 'https://' + `script.google.com/macros/s/${GOOGLE_API_KEY}/exec?q=${word}&target=${target}&source=${source}`;


function shuffle(array) {
  for (var i = array.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function replaceSpecialSyms(string) {
    var splSyms = {
        'ё': 'е',
        'ä': 'ae',
        'ö': 'oe',
        'ü': 'ue',
        'ß': 'ss',
    }

    for (var [key, value] of Object.entries(splSyms))
        string = string.replaceAll(key, value);

    string = string.replaceAll(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202F]/g, '');

    return string;
}

function chooseRightEnding(base, possibleEndings, total) {
    // base - слов
    // ends - ['о', 'а', '']

    if (possibleEndings.length !== 3)
        return base;

    var lastDigit = total % 10;

    if (lastDigit === 0)
        return base + possibleEndings[2];
    else if ((total !== 11 && lastDigit === 1))
        return base + possibleEndings[0];
    else if ((total < 12 || total > 14) && (lastDigit >= 2 && lastDigit <= 4))
        return base + possibleEndings[1];
    else
        return base + possibleEndings[2];
}
