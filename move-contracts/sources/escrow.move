module spearhead::escrow {
    use std::string::String;
    use aptos_framework::coin;
    use aptos_framework::event;
    use aptos_framework::object::{Self, Object};
    use std::signer;
    use std::collections::table::{Self, Table};
    use std::option::{Self, Option};
    use std::vector;
    use aptos_framework::aptos_coin::AptosCoin;

    struct Deal has store {
        payer: address,
        payee: address,
        amount: u64,
        funded: bool,
        released: bool,
        refunded: bool,
    }

    struct Escrow has key {
        deals: Table<u64, Deal>,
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

    public entry fun init_module(account: &signer) {
        let escrow = Escrow {
            deals: table::new(),
            next_id: 0,
        };
        move_to(account, escrow);
    }

    public entry fun create_escrow(account: &signer, payee: address, amount: u64) acquires Escrow {
        assert!(amount > 0, 1); // Error code for invalid amount
        
        // Transfer coins from payer to this module
        coin::transfer<AptosCoin>(signer::address_of(account), @spearhead, amount);
        
        let escrow = borrow_global_mut<Escrow>(@spearhead);
        let id = escrow.next_id;
        escrow.next_id = escrow.next_id + 1;

        let deal = Deal {
            payer: signer::address_of(account),
            payee,
            amount,
            funded: true,
            released: false,
            refunded: false,
        };

        table::insert(&mut escrow.deals, id, deal);

        // Emit event
        event::emit(EscrowCreatedEvent {
            id,
            payer: signer::address_of(account),
            payee,
            amount,
        });
    }

    public entry fun release(account: &signer, id: u64) acquires Escrow {
        let escrow = borrow_global_mut<Escrow>(@spearhead);
        let deal = table::borrow_mut(&mut escrow.deals, id);
        
        // Check if caller is the payer
        assert!(signer::address_of(account) == deal.payer, 2); // Error code for not payer
        
        // Check if deal is funded
        assert!(deal.funded, 3); // Error code for not funded
        
        // Check if deal is already completed
        assert!(!deal.released && !deal.refunded, 4); // Error code for already completed
        
        // Mark as released
        deal.released = true;
        let amount = deal.amount;
        deal.amount = 0;
        
        // Transfer funds to payee
        coin::transfer<AptosCoin>(@spearhead, deal.payee, amount);
        
        // Emit event
        event::emit(ReleasedEvent {
            id,
            to: deal.payee,
            amount,
        });
    }

    public entry fun refund(account: &signer, id: u64) acquires Escrow {
        let escrow = borrow_global_mut<Escrow>(@spearhead);
        let deal = table::borrow_mut(&mut escrow.deals, id);
        
        // Check if caller is the payer
        assert!(signer::address_of(account) == deal.payer, 2); // Error code for not payer
        
        // Check if deal is funded
        assert!(deal.funded, 3); // Error code for not funded
        
        // Check if deal is already completed
        assert!(!deal.released && !deal.refunded, 4); // Error code for already completed
        
        // Mark as refunded
        deal.refunded = true;
        let amount = deal.amount;
        deal.amount = 0;
        
        // Transfer funds back to payer
        coin::transfer<AptosCoin>(@spearhead, deal.payer, amount);
        
        // Emit event
        event::emit(RefundedEvent {
            id,
            to: deal.payer,
            amount,
        });
    }

    #[view]
    public fun get_deal(id: u64): (address, address, u64, bool, bool, bool) acquires Escrow {
        let escrow = borrow_global<Escrow>(@spearhead);
        let deal = table::borrow(&escrow.deals, id);
        (deal.payer, deal.payee, deal.amount, deal.funded, deal.released, deal.refunded)
    }
}