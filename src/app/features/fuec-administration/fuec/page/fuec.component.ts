import { Component, signal, ViewChild } from '@angular/core';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { TableLazyLoadEvent } from 'primeng/table';


import { ThirdPartyService } from '../../../third-party/shared/services/third-party.service';
import { FuecService } from '../fuec.service';

import { Fuec } from '../interfaces/fuec.interface';

import { Response } from '../../../../shared/models/response.interface';
import { FormGenericFieldConfig, FormGenericFieldOption } from '../../../../shared/models/form-generic.interface';
import { DataViewSection } from '../../../../shared/models/data-view-section';

import { DatatableComponent } from '../../shared/components/datatable/datatable.component';
import { DialogAddComponent } from '../../shared/components/dialog/dialog-add/dialog-add.component';
import { DialogEditComponent } from '../../shared/components/dialog/dialog-edit/dialog-edit.component';
import { DialogViewComponent } from '../../shared/components/dialog/dialog-view/dialog-view.component';
import { Page } from '../../../../shared/models/page.interface';
import { HttpErrorResponse } from '@angular/common/http';
import { ThirdParty } from '../../../third-party/interfaces/third-party.interfaces';
import { ContractService } from '../../contract/contract.service';
import { VehicleService } from '../../../vehicle-fleet-administration/vehicle/vehicle.service';
import { Contract } from '../../contract/interfaces/contract.interface';
import { Vehicle } from '../../../vehicle-fleet-administration/vehicle/interfaces/vehicle.interfaces';

@Component({
  selector: 'app-fuec',
  standalone: false,
  templateUrl: './fuec.component.html',
  styleUrl: './fuec.component.scss'
})
export class FuecComponent {

  constructor(
    private thirdPartyService: ThirdPartyService,
    private contractService: ContractService,
    private vehicleService: VehicleService,
    private fuecService: FuecService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,

  ) { }

  @ViewChild(DatatableComponent) dataTableComponent!: DatatableComponent;

  @ViewChild(DialogAddComponent) dialogAddComponent!: DialogAddComponent;

  @ViewChild(DialogEditComponent) dialogEditComponent!: DialogEditComponent;

  @ViewChild(DialogViewComponent) dialogViewComponent!: DialogViewComponent;

  selectedDocumentType: string = '';

  lastLazyLoadEvent!: TableLazyLoadEvent;

  selectedFuec = signal<any | undefined>(undefined);

  selectedTypeFuec = signal<number>(0);

  dataToView = signal<any>(null);

  pathAvatar = signal<string>("")

  fuecs: Fuec[] = new Array();
  totalRecords: number = 0;
  loading: boolean = false;

  fuec: Fuec = {
    id: null,
    registration_date: null,
    initial_date: null,
    end_date: null,
    origin: '',
    destination: '',
    route: '',
    trajectory: '',
    contract: null,
    vehicle: null
  };

  datatableField = signal<any[]>(
    [
      { name: "Codigo Fuec", value: "fuec_cod_complete", image: true },
      { name: "Fecha Inicio", value: "initial_date" },
      { name: "Fecha Fin", value: "end_date" },
      { name: "Ciudad Origen", value: "origin" },
      { name: "Ciudad Destino", value: "destination" },
      { name: "Trayectoria", value: "trajectory" },
      { name: "Vehiculo", valueFather: "vehicle", value: "plate" },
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
      },
      {
        icon: 'pi pi-download',
        command: () => { }
      }
    ]
  )

  fields = signal<FormGenericFieldConfig[]>([
    {
      label: 'Fecha Registro', selector: "registration_date", type: 'date', typeInput: '', keyFilter: '', mask: "",
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Ingrese la fecha de registro del fuec',
    },
    {
      label: 'Fecha Inicio', selector: "initial_date", type: 'date', typeInput: '', keyFilter: '', mask: "",
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Ingrese la fecha de inicio del fuec',
    },
    {
      label: 'Fecha Final', selector: "end_date", type: 'date', typeInput: '', keyFilter: '', mask: "",
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Ingrese la fecha final del fuec',
    },
    {
      label: 'Origen', selector: "origin", type: 'input', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese la ciudad de origen que se realizara el fuec'
    },
    {
      label: 'Destino', selector: "destination", type: 'input', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese la ciudad de destino que se realizara el fuec'
    },
    {
      label: 'Ruta', selector: "route", type: 'input', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese la ruta que se realizara el fuec'
    },
    {
      label: 'Trayectoria', selector: "trajectory", type: 'select', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Seleccione la trayectoria', options: [
        { label: "IDA", value: "IDA" },
        { label: "VUELTA", value: "VUELTA" },
        { label: "IDA Y VUELTA", value: "IDA Y VUELTA" }
      ]
    },
    {
      label: 'Contrato', selector: "contract", type: 'select', filter: true, typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Seleccione el fuec', options: []
    },
    {
      label: 'Vehículo', selector: "vehicle", type: 'select', filter: true, typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Seleccione el vehiculo', options: []
    },
  ]);

  dataView = signal<DataViewSection[]>(
    [
      {
        index: 1,
        title: 'Información del Fuec',
        icon: 'pi pi-file',
        selectors: [
          {
            name: 'Fuec Nro Extracto',
            selector: 'fuec_extract_nro',
            icon: 'pi pi-hashtag',
          },
          {
            name: 'Fecha de Registro',
            selector: 'registration_date',
            icon: 'pi pi-hashtag',
          },
          {
            name: 'Fecha de Inicio',
            selector: 'initial_date',
            icon: 'pi pi-calendar',
          },
          {
            name: 'Fecha de Final',
            selector: 'end_date',
            icon: 'pi pi-calendar',
          },
          {
            name: 'Ciudad de Origen',
            selector: 'origin',
            icon: 'pi pi-map-marker',
          },
          {
            name: 'Ciudad de Destino',
            selector: 'destination',
            icon: 'pi pi-map-marker',
          },
          {
            name: 'Ruta',
            selector: 'route',
            icon: 'pi pi-file',
          },
          {
            name: 'Trayectoria',
            selector: 'trajectory',
            icon: 'pi pi-map-marker',
          },
        ]
      },
      {
        index: 2,
        title: 'Información del Contrato',
        icon: 'pi pi-file',
        selectors: [
          {
            name: 'Número de Contrato',
            fatherValue: 'contract',
            selector: 'contract_nro',
          },
          {
            name: 'Numero interno del Contrato',
            fatherValue: 'contract',
            selector: 'internal_contract_nro',
            icon: 'pi pi-user',
          },
          {
            name: 'Tipo de Contrato',
            fatherValue: 'contract',
            selector: 'type_contract',
            icon: 'pi pi-user',
          },
          {
            name: 'Fecha de Registro',
            fatherValue: 'contract',
            selector: 'registration_date',
            icon: 'pi pi-user',
          },
          {
            name: 'Fecha de Inicio',
            fatherValue: 'contract',
            selector: 'initial_date',
            icon: 'pi pi-calendar',
          },
          {
            name: 'Fecha de Final',
            fatherValue: 'contract',
            selector: 'end_date',
            icon: 'pi pi-calendar',
          },
          {
            name: 'Objeto del Contrato',
            fatherValue: 'contract',
            selector: 'object_contract',
            icon: 'pi pi-user',
          },
        ]
      },
      {
        index: 3,
        title: 'Información del Cliente',
        icon: 'pi pi-users',
        selectors: [
          {
            name: 'Razon Social',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'business_name',
            icon: 'pi pi-building',
          },
          {
            name: 'Primer Nombre',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'first_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Segundo Nombre',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'second_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Primer Apellido',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'last_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Segundo Apellido',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'second_last_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Identificación',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'document_nro',
            icon: 'pi pi-id-card',
          },
          {
            name: 'Correo Electrónico',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'email',
            icon: 'pi pi-envelope',
          },
          {
            name: 'Teléfono',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'phone',
            icon: 'pi pi-phone',
          },
          {
            name: 'Dirección',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'client',
            fatherValue: 'third_party_client',
            selector: 'address',
            icon: 'pi pi-map-marker',
          },
        ]
      },
      {
        index: 4,
        title: 'Información del Responsable del Contrato',
        icon: 'pi pi-user-plus',
        selectors: [
          {
            name: 'Razon Social',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'client',
            fatherValue: 'third_party_administrative',
            selector: 'business_name',
          },
          {
            name: 'Primer Nombre',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'first_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Segundo Nombre',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'second_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Primer Apellido',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'last_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Segundo Apellido',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'second_last_name',
            icon: 'pi pi-user',
          },
          {
            name: 'Identificación',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'document_nro',
            icon: 'pi pi-id-card',
          },
          {
            name: 'Correo Electrónico',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'email',
            icon: 'pi pi-envelope',
          },
          {
            name: 'Teléfono',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'phone',
            icon: 'pi pi-phone',
          },
          {
            name: 'Dirección',
            greatGrandfatherValue: 'contract',
            grandFatherValue: 'administrative',
            fatherValue: 'third_party_administrative',
            selector: 'address',
            icon: 'pi pi-map-marker',
          },
        ]
      },
      {
        index: 5,
        title: 'Información del Vehiculo',
        icon: 'pi pi-car',
        selectors: [
          {
            name: 'Movil',
            fatherValue: 'vehicle',
            selector: 'movil',
          },
          {
            name: 'Placa',
            fatherValue: 'vehicle',
            selector: 'plate',
          },
          {
            name: 'Kilometraje',
            fatherValue: 'vehicle',
            selector: 'mileage',
          },
          {
            name: 'Marca',
            fatherValue: 'vehicle',
            selector: 'brand',
          },
          {
            name: 'Modelo',
            fatherValue: 'vehicle',
            selector: 'model',
          },
          {
            name: 'Cilindraje',
            fatherValue: 'vehicle',
            selector: 'cylinder',
          },
          {
            name: 'Color',
            fatherValue: 'vehicle',
            selector: 'color',
          },
          {
            name: 'Servicio',
            fatherValue: 'vehicle',
            selector: 'service',
          },
          {
            name: 'Tipo de Vehiculo',
            fatherValue: 'vehicle',
            selector: 'vehicle_class',
          },
          {
            name: 'Carroceria',
            fatherValue: 'vehicle',
            selector: 'body_type',
          },
          {
            name: 'Tipo de Motor',
            fatherValue: 'vehicle',
            selector: 'engine_type',
          },
          {
            name: 'Pasajeros',
            fatherValue: 'vehicle',
            selector: 'passengers',
          },
          {
            name: 'Numero de Motor',
            fatherValue: 'vehicle',
            selector: 'number_motor',
          },
          {
            name: 'Numero de Chasis',
            fatherValue: 'vehicle',
            selector: 'number_chasis',
          },
          {
            name: 'Fecha Kilometraje',
            fatherValue: 'vehicle',
            selector: 'date_mileage',
          },
        ]
      }
    ]
  )

  ngOnInit() {
  }

  loadFuecs(event: TableLazyLoadEvent) {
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
    this.fuecService.getAll(page, size, search).subscribe({
      next: (res: Response<Page<Fuec>>) => {
        this.loading = false;
        const { data } = res;
        this.fuecs = data.content;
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
    await this.getContracts(7);
    await this.getVehicles(8);
    this.dialogAddComponent.open();
  }

  edit(fuecId: number) {
    this.dialogEditComponent.open();
    if (fuecId > 0) {
      this.fuecService.getById(fuecId).subscribe({
        next: (res: Response<Fuec>) => {
          const { data } = res;
          this.selectedTypeFuec.set(data.id ?? 0);
          const flatFuec = {
            data: data,
          };
          this.selectedFuec.set(flatFuec);
          this.onEdit();
        }
      })
    }
  }

  view(fuecId: number) {
    this.dialogViewComponent.open();
    if (fuecId > 0) {
      this.fuecService.getById(fuecId).subscribe({
        next: (res: Response<Fuec>) => {
          const { data } = res;
          this.dataToView.set(data);
          this.onView();
        }
      })
    }
  }

  delete(fuecId: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que deseas eliminar este administrador?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.fuecService.delete(fuecId).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Fuec eliminado',
              detail: 'El fuec fue eliminado exitosamente.'
            });
            this.loadFuecs(this.lastLazyLoadEvent);
          },
          error: (err: HttpErrorResponse) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error al eliminar',
              detail: 'No se pudo eliminar el fuec: ' + err.message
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
    if (!this.selectedFuec) return;
    await this.getContracts(7);
    await this.getVehicles(8);
    this.dialogEditComponent.open();
  }

  onView() {
    if (!this.dataToView) return;
    const { third_party_administrative, ...rest } = this.dataToView();
    const flatFuec = {
      ...rest,
      ...third_party_administrative,
    };
    this.dataToView.set(flatFuec);
    this.dialogViewComponent.open();
  }

  async getContracts(i: number) {
    this.contractService.getList().subscribe({
      next: (res: Response<Contract[]>) => {
        if (res.success && res.data?.length) {
          const mappedOptions: FormGenericFieldOption[] = res.data.map(element => ({
            label: `${element.contract_nro} - ${element.object_contract}`.substring(0, 60),
            value: element.id !== null && element.id !== undefined ? element.id : ''
          }));

          const field = this.fields()[i];
          field.options = mappedOptions;
          this.fields.set([...this.fields()]);
        }
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error al cargar contratos',
          detail: `Error: ${err.message || err.name}`
        });
      },
    });
  }

  async getVehicles(i: number) {
    this.vehicleService.getList().subscribe({
      next: (res: Response<Vehicle[]>) => {
        if (res.success && res.data?.length) {
          const mappedOptions: FormGenericFieldOption[] = res.data.map(element => ({
            label: `${element.plate} - ${element.brand} ${element.model}`,
            value: element.id !== null && element.id !== undefined ? element.id : ''
          }));

          const field = this.fields()[i];
          field.options = mappedOptions;
          this.fields.set([...this.fields()]);
        }
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error al cargar vehiculos',
          detail: `Error: ${err.message || err.name}`
        });
      },
    });
  }

  onDelete() {
    console.log("Delete command");
  }

  onDownload(id: number) {
    this.fuecService.download(id).subscribe({
      next: (res: Blob) => {
        console.log(res);
        const url = window.URL.createObjectURL(res);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'fuec.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err: HttpErrorResponse) => {
        console.log(err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error al cargar vehiculos',
          detail: `Error: ${err.message || err.name}`
        });
      }
    })
  }

  handleTypeDocumentChange(value: string) {
    this.selectedDocumentType = value;
  }

  handleFormSubmit({ values, resetForm, closeDialog }:
    {
      values: any, resetForm: () => void, closeDialog: () => void
    }) {
    const { vehicle, contract, ...rest } = values;

    const newFuec: Fuec = {
      ...this.fuec,
      ...rest,
      vehicle: vehicle ? { id: vehicle } : null,
      contract: contract ? { id: contract } : null,
      id: null,
    }

    this.fuecService.save(newFuec).subscribe({
      next: (res: Response<Fuec>) => {
        this.messageService.add({
          severity: 'success', summary: 'Fuec guardado', detail: "El fuec fue guardado exitosamente!"
        });
        resetForm();
        closeDialog();
        this.loadFuecs(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Fuec no fue guardado', detail: "Error: " + err.error?.message || err.name
        })
        this.loading = false;
      }
    })
  }

  handleFormEditSubmit({ id, values, resetForm, closeDialog }:
    { id: number, values: any, resetForm: () => void, closeDialog: () => void }) {
    const { vehicle, contract, ...rest } = values;

    const fuecEdited: Fuec = {
      ...this.fuec,
      ...rest,
      vehicle: vehicle ? { id: vehicle } : null,
      contract: contract ? { id: contract } : null,
      id: null,
    }
    this.fuecService.update(id, fuecEdited).subscribe({
      next: (res: Response<Fuec>) => {
        this.messageService.add({
          severity: 'success', summary: 'Fuec editado', detail: "El fuec fue editado exitosamente!"
        });
        resetForm();
        closeDialog();
        this.loadFuecs(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Fuec no fue editado', detail: "Error: " + err.error?.message || err.name
        })
        this.loading = false;
      }
    })

  }

  onExport() {
    this.dataTableComponent.exportToCSV();
  }

}
