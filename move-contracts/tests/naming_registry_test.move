#[test_only]
module spearhead::naming_registry_test {
    use std::signer;
    use spearhead::naming_registry;

    #[test(account = @0x1)]
    fun test_set_and_get_name(account: signer) {
        naming_registry::init_module(&account);
        naming_registry::set_name(&account, string::utf8(b"Alice"));
        assert!(naming_registry::my_name(&account) == string::utf8(b"Alice"), 0);
    }
}