RETRY MECHANISM AND FLAKY TEST 

### WHAT IS RETRY MECHANISM?
Retry mechanism is a feature in playwright that automatically executes a failed test again.

### WHY RETRY MECHANISM IS USED?
1.To handle temporary test Failure.
2.To improve test reliability.
3.To identify flaky tests.
4.To reduce failures caused by temporary issues.

### WHAT ARE FLAKY TESTS?
Flaky tests are tests that sometimes pass and sometimes fail without any code changes.

### COMMON REASON FOR FLAKY TESTS
1.Network issues.
2.Slow applications response.
3.Timing problem.
4.Element loading delays.
5.Unstable test data.

### PLAYWRIGHT RETRY CONFIGURATION
```javascript
retries: 2,
```

### BENIFITS
1.Improve test reliability.
2.Helps identify temporary failures.
3.Detects flaky tests.

