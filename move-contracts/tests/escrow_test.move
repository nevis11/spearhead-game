#[test_only]
module spearhead::escrow_test {
    use std::signer;
    use spearhead::escrow;
    use aptos_framework::coin;
    use aptos_framework::aptos_coin;

    #[test(account = @0x1)]
    fun test_create_escrow(account: signer) {
        // Initialize the escrow module
        escrow::init_module(&account);
        
        // Create a simple escrow deal
        let payee = @0x2;
        escrow::create_escrow(&account, payee, 100);
        
        // Verify the deal was created
        let (payer, payee_result, amount, funded, released, refunded) = escrow::get_deal(0);
        assert!(payer == signer::address_of(&account), 0);
        assert!(payee_result == payee, 1);
        assert!(amount == 100, 2);
        assert!(funded, 3);
        assert!(!released, 4);
        assert!(!refunded, 5);
    }
}