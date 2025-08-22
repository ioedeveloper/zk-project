# ZoKrates Basic Language Constructs Tests

## Overview

This directory contains tests for fundamental ZoKrates language constructs, focusing on comparing different approaches to implementing the same functionality.

## Directory Structure

```
zokrates/
├── conditional_control_flow/     # Arithmetic constraints vs helper functions
├── loops/                        # For loops vs manual unrolling
├── arrays/                       # Array operations and indexing
├── arithmetic/                   # Basic arithmetic operations
├── boolean_logic/                # Boolean operations and comparisons
├── function_composition/         # Function composition patterns
└── README.md                     # This file
```

## Test Categories

### 1. Conditional Control Flow
- **Arithmetic Constraints**: Using multiplication and addition for conditionals
- **Helper Functions**: Using separate functions for different paths
- **Comparison**: Constraint count, compilation time, readability

### 2. Loop Constructs
- **For Loops**: Standard ZoKrates for loops
- **Manual Unrolling**: Explicit loop unrolling
- **Recursive Functions**: Recursive approaches
- **Comparison**: Constraint efficiency, code maintainability

### 3. Array Operations
- **Static Arrays**: Fixed-size array operations
- **Dynamic Arrays**: Variable-size array handling
- **Array Manipulation**: Array transformation operations
- **Comparison**: Memory usage, constraint generation

### 4. Arithmetic Operations
- **Basic Operations**: Addition, subtraction, multiplication
- **Field Operations**: Field arithmetic operations
- **Optimized Operations**: Using built-in optimizations
- **Comparison**: Constraint count, compilation efficiency

### 5. Boolean Logic
- **Arithmetic Booleans**: Boolean logic using arithmetic
- **Helper Booleans**: Boolean logic using helper functions
- **Comparison**: Constraint efficiency, readability

### 6. Function Composition
- **Simple Functions**: Basic function definitions
- **Complex Functions**: Nested function structures
- **Function Chaining**: Sequential function calls
- **Comparison**: Compilation overhead, maintainability

## Testing Methodology

### Metrics Measured
- **Compilation Time**: Time to compile each approach
- **Constraint Count**: Total constraint counts
- **Function Count**: Number of functions generated
- **File Sizes**: Compiled output sizes
- **Compilation Success**: Success/failure rates

### Test Process
1. **Implementation**: Create different approaches for same functionality
2. **Compilation**: Compile each approach with detailed metrics
3. **Analysis**: Compare constraint counts and file sizes
4. **Documentation**: Record findings and recommendations

## Expected Outcomes

1. **Best Practices**: Identify most efficient approaches for each construct
2. **Performance Insights**: Understand constraint generation patterns
3. **Code Quality**: Balance between efficiency and maintainability
4. **Language Understanding**: Deep dive into ZoKrates' capabilities

## Usage

Each subdirectory contains:
- **Implementation files**: Different approaches to test
- **Test scripts**: Automated testing and comparison
- **Results**: Compilation metrics and analysis
- **README**: Specific documentation for that construct

## Next Steps

- [ ] Conditional Control Flow
- [ ] Loops and Iteration
- [ ] Array Operations
- [ ] Arithmetic Operations
- [ ] Boolean Logic
- [ ] Function Composition
