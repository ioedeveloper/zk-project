use sha256::{sha256_var};

fn main(a: Field, b: Field, c: Field, d: Field) -> pub [u8; 32] {
    let a = a as u8;
    let b = b as u8;
    let c = c as u8;
    let d = d as u8;

    let input = [a, b, c, d];
    
    sha256_var(input, input.len() as u64)
}
