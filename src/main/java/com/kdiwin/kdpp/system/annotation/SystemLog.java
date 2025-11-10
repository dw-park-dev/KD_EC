package com.kdiwin.kdpp.system.annotation;

import com.kdiwin.kdpp.system.constant.SystemLogActionType;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface SystemLog {
    SystemLogActionType actionType();

}
