pragma circom 2.0.0;

// ============================================================================
// ADVANCED TEMPLATE COMPOSITION IN CIRCOM
// 
// This circuit demonstrates advanced Circom features:
// - Complex template composition with multiple nested components
// - Signal routing and transformation chains
// - Template parameter passing and signal mapping
// - Component instantiation with dynamic signal connections
// ============================================================================

template AdvancedTemplateComposition() {
    signal input a;
    signal input b;
    signal input c;
    signal input d;
    signal output result1;
    signal output result2;
    signal output result3;
    
    // Create a chain of template transformations
    component transformer1 = SignalTransformer();
    component transformer2 = SignalTransformer();
    component transformer3 = SignalTransformer();
    
    // Connect the transformation chain
    transformer1.input_val <== a;
    transformer2.input_val <== transformer1.output_val + b;
    transformer3.input_val <== transformer2.output_val * c;
    
    // Create parallel transformation paths
    component parallel1 = ParallelProcessor();
    component parallel2 = ParallelProcessor();
    
    parallel1.input1 <== a;
    parallel1.input2 <== b;
    parallel1.input3 <== c;
    
    parallel2.input1 <== b;
    parallel2.input2 <== c;
    parallel2.input3 <== d;
    
    // Combine results through a final aggregator
    component final_aggregator = ResultAggregator();
    
    final_aggregator.val1 <== transformer3.output_val;
    final_aggregator.val2 <== parallel1.result;
    final_aggregator.val3 <== parallel2.result;
    
    // Output the final results
    result1 <== final_aggregator.sum;
    result2 <== final_aggregator.product;
    result3 <== final_aggregator.combined;
}

// ============================================================================
// SIGNAL TRANSFORMER COMPONENT
// ============================================================================

template SignalTransformer() {
    signal input input_val;
    signal output output_val;
    
    // Apply a series of transformations
    signal temp1;
    signal temp2;
    signal temp3;
    
    temp1 <== input_val * 2;
    temp2 <== temp1 + 1;
    temp3 <== temp2 * temp2;
    
    output_val <== temp3;
}

// ============================================================================
// PARALLEL PROCESSOR COMPONENT
// ============================================================================

template ParallelProcessor() {
    signal input input1;
    signal input input2;
    signal input input3;
    signal output result;
    
    // Process inputs in parallel with different operations
    signal temp1;
    signal temp2;
    signal temp3;
    
    temp1 <== input1 * input2;
    temp2 <== input2 + input3;
    temp3 <== input1 - input3;
    
    // Combine parallel results
    result <== temp1 + temp2 + temp3;
}

// ============================================================================
// RESULT AGGREGATOR COMPONENT
// ============================================================================

template ResultAggregator() {
    signal input val1;
    signal input val2;
    signal input val3;
    signal output sum;
    signal output product;
    signal output combined;
    
    // Calculate different aggregations
    sum <== val1 + val2 + val3;
    product <== val1 * val2 * val3;
    
    // Create a complex combined result
    signal temp1;
    signal temp2;
    
    temp1 <== (val1 + val2) * val3;
    temp2 <== val1 * (val2 + val3);
    
    combined <== temp1 + temp2;
}

// ============================================================================
// MAIN COMPONENT FOR TESTING
// ============================================================================

component main { public [a, b, c, d] } = AdvancedTemplateComposition();
