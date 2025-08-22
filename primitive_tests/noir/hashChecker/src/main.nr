use poseidon::poseidon::bn254;

fn main(value1: Field, value2: Field, value3: Field, value4: Field, hash: pub Field) -> pub Field {
    let calculated_hash = bn254::hash_4([value1, value2, value3, value4]);

    assert(calculated_hash == hash);
    calculated_hash
}
