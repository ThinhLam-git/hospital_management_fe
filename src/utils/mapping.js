import formatDate from "./FormatDay";

export const mapToInvoiceDataUI = (invoice) => {
    return {
        id: invoice.mahd,
        patientId: invoice.patient?.mabn || "",
        patientName: invoice.patient?.tenbn || "",
        amount: invoice.tong_tien || "",
        date: invoice.thoi_gian_tao || "",
        status: invoice.trang_thai
    }
}

// Hàm để map dữ liệu từ backend sang định dạng frontend
export const mapToPhongKhamUI = dto => {
    return {
        ...dto,
        id: dto.mapk,
        roomName: dto.tenphong,
        position: dto.vitri,
        khoa:dto.khoa.tenkhoa,
    }
}

// Hàm để map dữ liệu từ backend sang định dạng frontend
export const mapPatientData = (api) => {
    return {
        id: api.mabn,
        name: api.tenbn,
        birthday: api.ngsinh,
        day: formatDate(api.created_at),
        phone: api.sdt,
        address: api.diachi,
        note: api.ghichu,
        sex: api.gioitinh,
        idCard: api.cccd,
    };
};


// Nhận bệnh nhân state, map to bệnh nhân request
export const mapToBenhNhanRequest = state => {
    return {
        tenbn: state.name,
        ngsinh: state.birthday,
        gioitinh: state.sex,
        cccd: state.idCard,
        sdt: state.phone,
        diachi: state.address,
        ghichu: state.note
    }
}

// Hàm mapping từ dto sang ui data tạm thời
// export const testingMap = (dto) => {
//     return {
//         id: dto.mabn,
//         name: dto.tenbn,
//         phone: dto.std,
//         idCard: '00000000'
//     }
// }

export const mapClsData = (api) => {
    if (!api || !api.macls || !api.tencls) {
        return null; // Loại bỏ phần tử không hợp lệ
    }

    return {
        value: api.macls || null,
        label: api.tencls || null,
        cost: api.gia || 0, // Giá trị mặc định nếu `gia` không tồn tại
    };
};


export const mapHsbaData = (api) => {
    return {
        patient: api.benhnhan ? mapPatientData(api.benhnhan) : undefined,
        benhly: api.ctba ? api.benhly.map( item => mapCtbaData(item)) : [],
        idba: api.maba || undefined,
        idbn: api.mabn || undefined,
        day: api.created_at ? formatDate(api.created_at) : undefined,
        note: api.ghichu || undefined,
        height: api.chieucao || undefined,
        weight: api.cannang || undefined,
        bloodPressure: api.huyetap || undefined,
        isNhapVien: api.nhapvien || undefined,
        symptom: api.trieuchung || undefined,
        pulse: api.mach || undefined,
        cls: api.ctcls ? api.ctcls.map(item => {
            return {
                idcls: item.macls,
                idba: item.maba,
                result: item.ketqua
            }
        }) : [],
        medicines: api.ctdts ? api.ctdts.map(item => mapThuocData(item)) : [],
        donthoc: api.donthuoc || undefined,
        maptenthuoc: api.thuocs.map(item => {
            return {
                name: item.tenthuoc,
                id: item.mathuoc
            }
        }),
        mapcls: api.canls.map(item => {
            return {
                name: item.tencls,
                id: item.macls
            }
        })
    }
}

export const mapHsbaDataToDb = (api) => {
    return {
        mabn: api.idbn,
        nhapvien: api.isNhapVien == true ?  api.idbn : 0,
        huyetap: api.bloodPressure,
        chieucao: api.height,
        ghichu: api.note,
        trieuchung: api.symptom,
        mach: api.pulse,
        cannang: api.weight,

    }

}


// Map từ Server Response to Dữ liệu hiển thị ở frontend
export const mapThuocData = (api) => {
    return {
        dongia: api.dongia || 0, // Giá trị mặc định nếu không có đơn giá
        donvi: api.donvi || '',
        id: api.mathuoc || null,
        medicine: api.tenthuoc || null,
        quantity: api.soluong || 0, // Giá trị mặc định nếu không có số lượng
        note: api.ghichu
    };
}; 

export const mapBenhData = (api) => {
    return {
        id: api.mabl,
        name: api.tenbl
    }
}

export const mapCtbaData = (api) => {
    return {
        name: api.tenbl,
        idbl: api.mabl
    }
}


// Map từ dữ liệu hiển thị ở Front end to Request Data
export const mapThuocDataToDb = (api) => {
    return {
        dongia: api.dongia,
        donvi: api.donvi,
        mathuoc: api.id,
        tenthuoc: api.medicine,
        soluong: api.quantity,
        ghichu: api.note,
    }
}

export const mapCtclsDataToDb = (api) => {
    return {
        macls: api.idcls
    }
}

export const mapBenhAnDataToDb = (api) => {
    return {
        mabl: api.idcls
    }
}

export const mapCtdtDataToDb = (api) => {
    return {
        mathuoc: api.id,
        soluong: api.quantity
    }
}