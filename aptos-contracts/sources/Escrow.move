module spearhead::Escrow {
    use std::signer;
    use aptos_framework::coin;
    use aptos_framework::event;
    use aptos_framework::aptos_coin::AptosCoin;

    struct Deal has store {
        payer: address,
        payee: address,
        amount: u64,
        funded: bool,
        released: bool,
        refunded: bool,
    }

    struct EscrowStore has key {
        deals: map<u64, Deal>,
        next_id: u64,
    }

    struct EscrowCreatedEvent has drop, store {
        id: u64,
        payer: address,
        payee: address,
        amount: u64,
    }

    struct ReleasedEvent has drop, store {
        id: u64,
        to: address,
        amount: u64,
    }

    struct RefundedEvent has drop, store {
        id: u64,
        to: address,
        amount: u64,
    }

    public entry fun initialize(escrow_account: &signer) {
        move_to(escrow_account, EscrowStore {
            deals: map{},
            next_id: 0,
        });
    }

    public entry fun create_escrow(payer: &signer, payee: address, amount: u64) acquires EscrowStore {
        assert!(amount > 0, 1);

        let payer_address = signer::address_of(payer);
        let escrow_ref = borrow_global_mut<EscrowStore>(@spearhead);
        let id = escrow_ref.next_id;
        escrow_ref.next_id = escrow_ref.next_id + 1;

        // Create the deal
        let deal = Deal {
            payer: payer_address,
            payee,
            amount,
            funded: true,
            released: false,
            refunded: false,
        };

        // Store the deal
        map::insert(&mut escrow_ref.deals, id, deal);

        // Transfer coins from payer to this module account
        coin::transfer<AptosCoin>(payer, @spearhead, amount);

        // Emit event
        event::emit_event(EscrowCreatedEvent {
            id,
            payer: payer_address,
            payee,
            amount,
        });
    }

    public entry fun release(payer: &signer, id: u64) acquires EscrowStore {
        let payer_address = signer::address_of(payer);
        let escrow_ref = borrow_global_mut<EscrowStore>(@spearhead);
        let deal = map::borrow_mut(&mut escrow_ref.deals, id);

        // Check permissions and state
        assert!(payer_address == deal.payer, 2);
        assert!(deal.funded, 3);
        assert!(!deal.released && !deal.refunded, 4);

        // Mark as released
        deal.released = true;
        let amount = deal.amount;
        deal.amount = 0;

        // Transfer coins to payee
        coin::transfer<AptosCoin>(@spearhead, deal.payee, amount);

        // Emit event
        event::emit_event(ReleasedEvent {
            id,
            to: deal.payee,
            amount,
        });
    }

    public entry fun refund(payer: &signer, id: u64) acquires EscrowStore {
        let payer_address = signer::address_of(payer);
        let escrow_ref = borrow_global_mut<EscrowStore>(@spearhead);
        let deal = map::borrow_mut(&mut escrow_ref.deals, id);

        // Check permissions and state
        assert!(payer_address == deal.payer, 2);
        assert!(deal.funded, 3);
        assert!(!deal.released && !deal.refunded, 4);

        // Mark as refunded
        deal.refunded = true;
        let amount = deal.amount;
        deal.amount = 0;

        // Transfer coins back to payer
        coin::transfer<AptosCoin>(@spearhead, deal.payer, amount);

        // Emit event
        event::emit_event(RefundedEvent {
            id,
            to: deal.payer,
            amount,
        });
    }

    #[view]
    public fun get_deal(id: u64): (address, address, u64, bool, bool, bool) acquires EscrowStore {
        let escrow_ref = borrow_global<EscrowStore>(@spearhead);
        let deal = map::borrow(&escrow_ref.deals, id);
        (deal.payer, deal.payee, deal.amount, deal.funded, deal.released, deal.refunded)
    }

    #[view]
    public fun get_next_id(): u64 acquires EscrowStore {
        let escrow_ref = borrow_global<EscrowStore>(@spearhead);
        escrow_ref.next_id
    }
}