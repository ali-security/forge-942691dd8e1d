/**
 * Records every test skipped at runtime together with its reason, and prints
 * the full list once after the whole suite (mocha and karma otherwise print
 * only a pending count, with no reason).
 */
var SKIPPED_TESTS = [];

// registered on the root suite when first required at file top level
after(function() {
  console.log('Skipped tests (' + SKIPPED_TESTS.length + '):');
  for(var i = 0; i < SKIPPED_TESTS.length; ++i) {
    console.log('  SKIPPED ' + SKIPPED_TESTS[i]);
  }
});

/**
 * Skips the current test (or, from a hook, the current suite) and records
 * why.
 *
 * @param ctx the mocha context (`this`).
 * @param reason why the test cannot run in this environment.
 */
module.exports.skip = function(ctx, reason) {
  var title = ctx.test.type === 'hook' ?
    ctx.test.parent.fullTitle() + ' (all tests in suite)' :
    ctx.test.fullTitle();
  var entry = title + ': ' + reason;
  SKIPPED_TESTS.push(entry);
  console.log('SKIPPED ' + entry);
  ctx.skip();
};
