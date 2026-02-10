import { expect } from 'chai';
import { calculateVolume } from '../src/rectangle';


describe("Téglatest tesztelése", () => {

    it("in_1_2_3_out_6", () => {

        const actual = calculateVolume(1, 2, 3);
        const expected = 6;
        expect(actual).equal(expected)
    })


    it("in_2_3_4_out_24", () => {

        const actual = calculateVolume(2, 3, 4);
        const expected = 24;
        expect(actual).equal(expected)
    })

})