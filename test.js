var assert = require('assert');
var gutil = require('gulp-util');
var extract = require('./index');
var stream = extract({ filename: 'messages.po' });
var received = false;

stream.on('data', function (file) {
  var output = file.contents.toString();
  received = true;
  assert(output.indexOf('msgid "hello"') !== -1, output);
  assert(output.indexOf('msgstr "Say \\"hello\\""') !== -1, output);
  assert(output.indexOf('msgid "A \\"quote\\""') !== -1, output);
});
stream.on('end', function () { assert(received); });
stream.end(new gutil.File({
  path: 'example.jade',
  contents: Buffer.from('p(l10n="hello") Say "hello"\ninput(l10n-title=\'A "quote"\')')
}));
