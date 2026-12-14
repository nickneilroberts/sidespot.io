import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OtherMaterials } from './other-materials';

describe('OtherMaterials', () => {
  let component: OtherMaterials;
  let fixture: ComponentFixture<OtherMaterials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OtherMaterials],
    }).compileComponents();

    fixture = TestBed.createComponent(OtherMaterials);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
