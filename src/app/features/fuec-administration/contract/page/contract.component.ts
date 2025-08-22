import { Component, signal, ViewChild } from '@angular/core';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ContractService } from '../contract.service';
import { DatatableComponent } from '../../shared/components/datatable/datatable.component';
import { DialogAddComponent } from '../../shared/components/dialog/dialog-add/dialog-add.component';
import { DialogEditComponent } from '../../shared/components/dialog/dialog-edit/dialog-edit.component';
import { DialogViewComponent } from '../../shared/components/dialog/dialog-view/dialog-view.component';
import { TableLazyLoadEvent } from 'primeng/table';
import { Contract } from '../interfaces/contract.interface';
import { TypeContracts } from '../interfaces/enums/TypeContracts';
import { Page } from '../../../../shared/models/page.interface';
import { Response } from '../../../../shared/models/response.interface';
import { HttpErrorResponse } from '@angular/common/http';
import { ThirdParty } from '../../../third-party/interfaces/third-party.interfaces';
import { ThirdPartyService } from '../../../third-party/shared/services/third-party.service';
import { DataViewSection } from '../../../../shared/models/data-view-section';

@Component({
  selector: 'app-contract',
  standalone: false,
  templateUrl: './contract.component.html',
  styleUrl: './contract.component.scss'
})
export class ContractComponent {

  constructor(
    private thirdPartyService: ThirdPartyService,
    private contractService: ContractService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,

  ) { }

  @ViewChild(DatatableComponent) dataTableComponent!: DatatableComponent;

  @ViewChild(DialogAddComponent) dialogAddComponent!: DialogAddComponent;

  @ViewChild(DialogEditComponent) dialogEditComponent!: DialogEditComponent;

  @ViewChild(DialogViewComponent) dialogViewComponent!: DialogViewComponent;

  selectedDocumentType: string = '';

  lastLazyLoadEvent!: TableLazyLoadEvent;

  selectedContract = signal<any | undefined>(undefined);

  selectedTypeContract = signal<number>(0);

  existThirdPartyId: number = 0

  dataToView = signal<any>(null);

  pathAvatar = signal<string>("")

  contracts: Contract[] = new Array();
  totalRecords: number = 0;
  loading: boolean = false;

  contract: Contract = {
    id: null,
    type_contract: TypeContracts.CONTRACT_BUSINESS_TRANSPORT,
    registration_date: null,
    initial_date: null,
    end_date: null,
    object_contract: '',
    client: null,
    administrative: null,
  };

  datatableField = signal<any[]>(
    [
      { name: "Numero Contrato", value: "contract_nro", image: true },
      { name: "Tipo de Contrato", value: "type_contract" },
      { name: "Fecha Inicio", value: "initial_date" },
      { name: "Fecha Fin", value: "end_date" },
      { name: "Objeto del Contrato", value: "object_contract" },
    ]
  );

  activityUser = signal<MenuItem[]>(
    [
      {
        icon: 'pi pi-pencil',
        command: () => { this.onEdit(); }
      },
      {
        icon: 'pi pi-eye',
        command: () => { this.onView(); }
      },
      {
        icon: 'pi pi-trash',
        command: () => { this.onDelete(); }
      }
    ]
  )

  fields = signal<any[]>([
    {
      label: 'Consecutivo Interno del Contrato', selector: "internal_number_contract", type: 'input', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-12 col-md-6', required: false, tooltip: 'Ingrese el consecutivo interno del contrato'
    },
    {
      label: 'Tipo de contrato', selector: "type_contract", type: 'select', typeInput: '', responsive: 'col-12 col-sm-12 col-md-6', required: true, options: [
        { label: "Contrato para transporte de empleados", value: "CONTRACT_BUSINESS_TRANSPORT" },
        { label: "Contrato transporte de estudiantes", value: "STUDENT_TRANSPORT_CONTRACT" },
        { label: "Contrato para transporte de turistas", value: "CONTRACT_TOURIST_TRANSPORT" },
        { label: "Contrato para un grupo específico de usuarios", value: "CONTRACT_SPECIFIC_GROUP_USERS" },
        { label: "Contrato para transporte de usuarios del servicio de salud", value: "HEALTH_TRANSPORTATION_CONTRACT" },
      ],
      tooltip: 'Seleccione el tipo de contrato',
    },
    {
      label: 'Fecha Registro', selector: "registration_date", type: 'date', typeInput: '', keyFilter: '', mask: "",
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Ingrese la fecha de registro del contrato',
    },
    {
      label: 'Fecha Inicio', selector: "initial_date", type: 'date', typeInput: '', keyFilter: '', mask: "",
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Ingrese la fecha de inicio del contrato',
    },
    {
      label: 'Fecha Final', selector: "end_date", type: 'date', typeInput: '', keyFilter: '', mask: "",
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Ingrese la fecha final del contrato',
    },
    {
      label: 'Objecto del Contrato', selector: "object_contract", type: 'textarea', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese el objeto del contrato'
    },
    {
      label: 'Cliente', selector: "client", type: 'select', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Seleccione el cliente del contrato', options: []
    },
    {
      label: 'Responsable', selector: "administrative", type: 'select', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Seleccione el responsable del contrato', options: []
    },
  ]);

  dataView = signal<DataViewSection[]>(
    [
      {
        index: 1,
        title: 'Información del Contrato',
        icon: 'pi pi-file',
        selectors: [
          {
            name: 'Contrato Nro',
            selector: 'contract_nro',
            icon: 'pi pi-hashtag',
          },
          {
            name: 'Numero interno del contrato',
            selector: 'internal_number_contract',
            icon: 'pi pi-hashtag',
          },
          {
            name: 'Tipo de contrato',
            selector: 'type_contract',
            icon: 'pi pi-building',
          },
          {
            name: 'Fecha de registro',
            selector: 'registration_date',
            icon: 'pi pi-calendar',
          },
          {
            name: 'Fecha de inicio',
            selector: 'initial_date',
            icon: 'pi pi-calendar',
          },
          {
            name: 'Fecha final',
            selector: 'end_date',
            icon: 'pi pi-calendar',
          },
          {
            name: 'Objeto del contrato',
            selector: 'object_contract',
            icon: 'pi pi-file',
          },
        ]
      },
      {
        index: 2,
        title: 'Información del Cliente',
        icon: 'pi pi-users',
        selectors: [
          {
            name: 'Razon Social',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'business_name',
            icon: 'pi pi-building',
          },
          {
            name: 'Primer Nombre',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'first_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Segundo Nombre',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'second_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Primer Apellido',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'last_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Segundo Apellido',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'second_last_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Identificación',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'document_nro',
            icon: 'pi pi-id-card',
          },
          {
            name: 'Correo Electrónico',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'email',
            icon: 'pi pi-envelope',
          },
          {
            name: 'Teléfono',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'phone',
            icon: 'pi pi-phone',
          },
          {
            name: 'Dirección',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'address',
            icon: 'pi pi-map-marker',
          },
        ]
      },
      {
        index: 3,
        title: 'Información del Responsable',
        icon: 'pi pi-user-plus',
        selectors: [
          {
            name: 'Razon Social',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'business_name',
          },
          {
            name: 'Primer Nombre',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'first_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Segundo Nombre',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'second_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Primer Apellido',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'last_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Segundo Apellido',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'second_last_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Identificación',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'document_nro',
            icon: 'pi pi-id-card',
          },
          {
            name: 'Correo Electrónico',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'email',
            icon: 'pi pi-envelope',
          },
          {
            name: 'Teléfono',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'phone',
            icon: 'pi pi-phone',
          },
          {
            name: 'Dirección',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'address',
            icon: 'pi pi-map-marker',
          },
        ]
      }
    ]
  )

  ngOnInit() {
  }

  loadContracts(event: TableLazyLoadEvent) {
    if (event) {
      this.lastLazyLoadEvent = event;
    }
    const e = event || this.lastLazyLoadEvent || { first: 0, rows: 5, globalFilter: '' };
    const page = e.first ? e.first / (e.rows || 5) : 0;
    const size = e.rows || 5;
    let search = e.globalFilter || "";
    if (Array.isArray(search)) {
      search = search.join(" ");
    }
    this.loading = true;
    this.contractService.getAll(page, size, search).subscribe({
      next: (res: Response<Page<Contract>>) => {
        this.loading = false;
        const { data } = res;
        this.contracts = data.content;
        this.totalRecords = data.total_elements;


      },
      error: (err: HttpErrorResponse) => {
        this.messageService.add({
          severity: 'error', summary: 'Los administradores no fueron cargados', detail: "Error: " + err.name
        })
        this.loading = false
      },
    });
  }

  async open() {
    await this.getThirdParties("client", "", 6);
    await this.getThirdParties("administrative", "RESPONSIBLE", 7);
    this.dialogAddComponent.open();
  }

  edit(contractId: number) {
    this.dialogEditComponent.open();
    if (contractId > 0) {
      this.contractService.getById(contractId).subscribe({
        next: (res: Response<Contract>) => {
          const { data } = res;

          this.selectedTypeContract.set(data.id ?? 0);
          const flatContract = {
            data: data,
          };
          this.selectedContract.set(flatContract);
          this.onEdit();
        }
      })
    }
  }

  view(contractId: number) {
    this.dialogViewComponent.open();
    if (contractId > 0) {
      this.contractService.getById(contractId).subscribe({
        next: (res: Response<Contract>) => {
          const { data } = res;
          this.dataToView.set(data);
          this.onView();
        }
      })
    }
  }

  delete(contractId: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que deseas eliminar este administrador?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.contractService.delete(contractId).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Contrato eliminado',
              detail: 'El contrato fue eliminado exitosamente.'
            });
            this.loadContracts(this.lastLazyLoadEvent);
          },
          error: (err: HttpErrorResponse) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error al eliminar',
              detail: 'No se pudo eliminar el contrato: ' + err.message
            });
          }
        });
      },
      reject: () => {
        return
      }
    });
  }

  async onEdit() {
    if (!this.selectedContract) return;
    await this.getThirdParties("client", "", 6);
    await this.getThirdParties("administrative", "RESPONSIBLE", 7);
    this.dialogEditComponent.open();
  }

  onView() {
    if (!this.dataToView) return;
    const { third_party_administrative, ...rest } = this.dataToView();
    const flatContract = {
      ...rest,
      ...third_party_administrative,
    };
    this.dataToView.set(flatContract);
    this.dialogViewComponent.open();
  }

  async getThirdParties(typeThirdParty: string, category: string, i: number) {
    this.thirdPartyService.getList(typeThirdParty, category).subscribe({
      next: (res: Response<ThirdParty[]>) => {
        if (res.success && res.data?.length) {
          const mappedOptions = res.data.map(element => ({
            label: element.business_name
              ? `${element.document_nro} - ${element.business_name}`
              : `${element.document_nro} - ${element.first_name} ${element?.second_name || ''} ${element.last_name} ${element?.second_last_name || ''}`,
            value: element.id
          }));

          const field = this.fields()[i];
          field.options = mappedOptions;
          this.fields.set([...this.fields()]);
        }
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error al cargar propietarios',
          detail: `Error: ${err.message || err.name}`
        });
      },
    });
  }

  onDelete() {
    console.log("Delete command");
  }

  handleTypeDocumentChange(value: string) {
    this.selectedDocumentType = value;
  }

  handleFormSubmit({ values, resetForm, closeDialog }:
    {
      values: any, resetForm: () => void, closeDialog: () => void
    }) {
    const { administrative, client, ...rest } = values;

    const newContract: Contract = {
      ...this.contract,
      ...rest,
      client: client ? { id: client } : null,
      administrative: administrative ? { id: administrative } : null,
      id: null,
    }

    this.contractService.save(newContract).subscribe({
      next: (res: Response<Contract>) => {
        this.messageService.add({
          severity: 'success', summary: 'Contrato guardado', detail: "El contrato fue guardado exitosamente!"
        });
        resetForm();
        closeDialog();
        this.loadContracts(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Contrato no fue guardado', detail: "Error: " + err.error?.message || err.name
        })
        this.loading = false;
      }
    })
  }

  handleFormEditSubmit({ id, values, resetForm, closeDialog }:
    { id: number, values: any, resetForm: () => void, closeDialog: () => void }) {
    const { administrative, client, ...rest } = values;

    const contractEdited: Contract = {
      ...this.contract,
      ...rest,
      client: client ? { id: client } : null,
      administrative: administrative ? { id: administrative } : null,
      id: null,
    }
    this.contractService.update(id, contractEdited).subscribe({
      next: (res: Response<Contract>) => {
        this.messageService.add({
          severity: 'success', summary: 'Contrato editado', detail: "El contrato fue editado exitosamente!"
        });
        this.existThirdPartyId = 0;
        resetForm();
        closeDialog();
        this.loadContracts(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Contrato no fue editado', detail: "Error: " + err.error?.message || err.name
        })
        this.loading = false;
      }
    })

  }

  onExport() {
    this.dataTableComponent.exportToCSV();
  }
}
